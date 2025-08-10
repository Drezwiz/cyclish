<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Payment;
use App\Models\User;
use App\Models\ShippingAddress;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Auth;
use GuzzleHttp\Client;
use App\Helpers\GeneralHelper;
use App\Models\B2CTransaction;
use App\Models\PaybillBalance;
use App\Models\Role;
use Illuminate\Support\Facades\Hash;

class PaymentController extends Controller
{
    protected $consumer_key;
    protected $consumer_secret;
    protected $base_url;
    protected $business_short_code;
    protected $passkey;
    protected $callback_url;
    protected $result_url;
    protected $balance_result_url;
    protected $queue_timeout_url;
    protected $initiator_name;
    protected $initiator_password;
    protected $account_reference;
    protected $c2b_confirmation_url;
    protected $c2b_validation_url;
    protected $b2c_transfer_result_url;

    public function __construct()
    {
        $this->consumer_key = env('APP_ENV') === "local" ? env('MPESA_SANDBOX_CONSUMER_KEY') : env('MPESA_LIVE_CONSUMER_KEY');
        $this->consumer_secret = env('APP_ENV') === "local" ? env('MPESA_SANDBOX_CONSUMER_SECRET') : env('MPESA_LIVE_CONSUMER_SECRET');
        $this->base_url = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_BASE_URL') : env('MPESA_LIVE_BASE_URL');
        $this->business_short_code = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_BUSINESS_SHORT_CODE') : env('MPESA_LIVE_BUSINESS_SHORT_CODE');
        $this->passkey = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_PASSKEY') : env('MPESA_LIVE_PASSKEY');
        $this->callback_url = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_CALLBACK_URL') : env('MPESA_LIVE_CALLBACK_URL');
        $this->result_url = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_RESULT_URL') : env('MPESA_LIVE_RESULT_URL');
        $this->balance_result_url = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_BALANCE_RESULT_URL') : env('MPESA_LIVE_BALANCE_RESULT_URL');
        $this->queue_timeout_url = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_QUEUE_TIMEOUT_URL') : env('MPESA_LIVE_QUEUE_TIMEOUT_URL');
        $this->initiator_name = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_INITIATOR_NAME') : env('MPESA_LIVE_INITIATOR_NAME');
        $this->initiator_password = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_INITIATOR_PASSWORD') : env('MPESA_LIVE_INITIATOR_PASSWORD');
        $this->account_reference = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_ACCOUNT_REFERENCE') : env('MPESA_LIVE_ACCOUNT_REFERENCE');
        $this->c2b_confirmation_url = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_C2B_CONFRIMATION_URL') : env('MPESA_LIVE_C2B_CONFRIMATION_URL');
        $this->c2b_validation_url = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_C2B_VALIDATION_URL') : env('MPESA_LIVE_C2B_VALIDATION_URL');
        $this->b2c_transfer_result_url = env('APP_ENV') === 'local' ? env('MPESA_SANDBOX_B2C_TRANSFER_RESULT_URL') : env('MPESA_LIVE_B2C_TRANSFER_RESULT_URL');
    }

    public function saveShippingAddress(Request $request)
    {
        try {
            $user_id = $request->user_id;
            $pickup_mtaani_agent_id = $request->pickup_mtaani_agent_id;

            // Use firstOrCreate to check if the shipping address already exists
            $data = ShippingAddress::firstOrCreate(
                [
                    "user_id" => $user_id,
                    "pickup_mtaani_agent_id" => $pickup_mtaani_agent_id
                ]
            );

            return response()->json([
                "status" => "Success",
                "message" => $data->wasRecentlyCreated
                    ? "Shipping Address saved successfully"
                    : "Shipping Address already exists",
                "data" => $data
            ]);
        } catch (\Throwable $th) {
            return response()->json([
                "status" => "Failed",
                "message" => "An error occurred while saving shipping address",
            ]);
        }
    }

    public function makePayment(Request $request)
    {
        try {
            $validated_data = $request->validate([
                'user_id' => 'required|string',
                'phone_number' => 'required|string',
                'amount' => 'required|numeric',
                'order' => 'required|array',
                'shipping_address_id' => 'nullable|string',
                'coupon_id' => 'nullable|string',
            ]);

            $phone_number = $validated_data['phone_number'];
            $amount = env('APP_ENV') === 'local' ? 1 : $validated_data['amount'];
            // $amount =1;
            $order = $validated_data['order'];
            $user_id = $validated_data['user_id'];
            $shipping_address_id = $validated_data['shipping_address_id'];
            $coupon_id = $validated_data['coupon_id'];
            $account_number = 'CJKE-' . Str::uuid();

            $access_token_response = GeneralHelper::generate_mpesa_access_token($this->base_url, $this->consumer_key, $this->consumer_secret);
            if ($access_token_response["status"] == "Success") {
                $access_token = $access_token_response['data']['access_token'];

                $timestamp = date('YmdHis');
                $password = base64_encode($this->business_short_code . $this->passkey . $timestamp);

                $payload = [
                    'BusinessShortCode' => $this->business_short_code,
                    'Password' => $password,
                    'Timestamp' => $timestamp,
                    'TransactionType' => 'CustomerPayBillOnline',
                    'Amount' => $amount,
                    'PartyA' => $phone_number,
                    'PartyB' => $this->business_short_code,
                    'PhoneNumber' => $phone_number,
                    'CallBackURL' => $this->callback_url,
                    'AccountReference' => $this->account_reference,
                    'TransactionDesc' => 'Product payment for ' . $this->account_reference
                ];

                $path = '/mpesa/stkpush/v1/processrequest';
                $response = Http::withToken($access_token)->post($this->base_url . $path, $payload);

                if ($response->successful()) {
                    $json_response = $response->json();

                    $checkout_request_id = $json_response["CheckoutRequestID"];
                    $merchant_request_id = $json_response["MerchantRequestID"];

                    $newOrder = Order::create([
                        'user_id' => $user_id,
                        'reference_number' => $account_number,
                        'phone_number' => $phone_number,
                        'amount' => $amount,
                        'shipping_address_id' => $shipping_address_id,
                        'coupon_id' => $coupon_id,
                        'order_items_number' => count($order),
                        'has_extras' => $request->has_extras
                    ]);


                    foreach ($order as $item) {
                        OrderItem::create([
                            'user_id' => $user_id,
                            'order_id' => $newOrder->id,
                            'product_id' => $item['product']['id'],
                            'amount' => $item['amount'],
                            'quantity' => $item['quantity'],
                            'color' => $item['color'],
                            'material' => json_encode($item['material'][0]),
                            'size' => $item['size'],
                            'coupon_id' => $coupon_id,
                            'jersey_name' => $item['jersey_name']??"",
                            'jersey_number' => $item['jersey_number']??""
                        ]);
                    }

                    Payment::create([
                        'user_id' => $user_id,
                        'order_id' => $newOrder->id,
                        'reference_number' => $account_number,
                        'phone_number' => $phone_number,
                        'amount' => $amount,
                        'status' => "0",
                        "merchant_request_id" => $merchant_request_id,
                        "checkout_request_id" => $checkout_request_id,
                        "transaction_channel" => "STK",
                        "transaction_type" => "deposit",
                        'account_number' => $this->account_reference,
                    ]);

                    User::where('id', $user_id)->update(['phone_number' => $phone_number]);

                    /**
                     * Start checking for status
                     */
                    $res = $this->check_mpesa_payment_status($checkout_request_id, $user_id, $account_number, $amount, $phone_number);

                    return $res;

                    // return response()->json([
                    //     "status"=>"Success",
                    //     "message"=>"Initiated",
                    //     "data"=>$response->json()
                    // ]);

                } else {
                    return response()->json([
                        "status" => "Failed",
                        "message" => "An error occured while initiating payment",
                        "error" => $response->json()
                    ]);
                }
            } else {
                return $access_token_response;
            }
        } catch (\Throwable $th) {
            dd($th);
            return response()->json([
                "status" => "Failed",
                "message" => "An error occured while initiating payment",
            ]);
        }
    }

    public function check_mpesa_payment_status($checkout_request_id, $user_id, $account_number, $amount, $phone_number)
    {
        $timeout = 62;
        $interval = 1;
        $startTime = time();

        try {
            $access_token_response = GeneralHelper::generate_mpesa_access_token($this->base_url, $this->consumer_key, $this->consumer_secret);
            if ($access_token_response["status"] == "Success") {
                $access_token = $access_token_response['data']['access_token'];

                // $transaction_id = $request->transaction_id;
                // $checkout_request_id = $request->checkout_request_id;
                $timestamp = date('YmdHis');
                $password = base64_encode($this->business_short_code . $this->passkey . $timestamp);

                $security_credential = GeneralHelper::generate_security_credential($this->initiator_password);

                // $payload = [
                //     "Initiator" => $this->initiator_name,
                //     "SecurityCredential" => $security_credential,
                //     "CommandID" => "TransactionStatusQuery",
                //     "TransactionID" => $transaction_id,
                //     "OriginatorConversationID" =>"AG_20190826_0000777ab7d848b9e721",
                //     "PartyA" => $this->business_short_code, 
                //     "IdentifierType" => "4",
                //     "ResultURL" => $this->result_url,
                //     "QueueTimeOutURL" => $this->queue_timeout_url,
                //     "Remarks" => "Checking status for transaction",
                //     "Occasion" => "Transaction ID: " . $transaction_id
                // ];

                $payload = [
                    "BusinessShortCode" => $this->business_short_code,
                    "Password" => $password,
                    "Timestamp" => $timestamp,
                    "CheckoutRequestID" => $checkout_request_id,
                ];


                // $path = '/mpesa/transactionstatus/v1/query';
                $path = '/mpesa/stkpushquery/v1/query';
                $endpoint = $this->base_url . $path;

                while (time() - $startTime < $timeout) {
                    $response = Http::withToken($access_token)->post($endpoint, $payload);
                    $json_response = $response->json();
                    Log::info($json_response);
                    if (isset($json_response["errorCode"])) {
                        if (!$json_response["errorCode"] == "500.001.1001") {
                            return [
                                "status" => "Failed",
                                "message" => "An error occured while checking transaction status"
                            ];

                            // return $json_response;
                        }
                    } else if (isset($json_response["ResultCode"]) && $json_response["ResultCode"] !== '4999') {
                        switch ($json_response["ResultCode"]) {
                            case "1037":
                                return [
                                    "status" => "Failed",
                                    "message" => "Error: Phone number cannot be reached."
                                ];
                            case "1032":
                                return [
                                    "status" => "Failed",
                                    "message" => "Error: Request cancelled by user"
                                ];
                            case "1":
                                return [
                                    "status" => "Failed",
                                    "message" => "Error: The balance is insufficient for this transaction"
                                ];
                            case "2001":
                                return [
                                    "status" => "Failed",
                                    "message" => "Error: You've entered a wrong pin"
                                ];
                            case "0":
                                $order = Order::where('reference_number', $account_number)->with("user")->first();
                                $order->update(['status' => 1]);

                                OrderItem::where('order_id', $order->id)->update(['status' => 1]);
                                Payment::where('reference_number', $account_number)->update(['status' => 1]);

                                $orderItems = OrderItem::where('order_id', $order->id)->with("product")->with("user")->get();

                                Log::info($orderItems);

                                return response()->json([
                                    'status' => 'Success',
                                    'message' => 'Your payment was processed successfully',
                                    'data' => [
                                        'order' => $order,
                                        'orderItems' => $orderItems,
                                    ],
                                ]);
                            default:
                                return [
                                    "status" => "Failed",
                                    "message" => "An error occurred while processing the transaction"
                                ];
                        }
                    }
                    sleep($interval);
                }
                return response()->json([
                    'status' => 'Failed',
                    'message' => 'You did not complete your payment, please try again later',
                ]);
            } else {
                return $access_token_response;
            }
        } catch (\Throwable $th) {
            dd($th);
            return response()->json([
                "status" => "Failed",
                "message" => "An error occured while checking payment status",
            ]);
        }
    }

    public function callback(Request $request)
    {
        $body = $request->all();
        Log::info("---------Callback data-----------");
        Log::info($body);

        $merchant_request_id = $request["Body"]["stkCallback"]["MerchantRequestID"];
        $checkout_request_id = $request["Body"]["stkCallback"]["CheckoutRequestID"];
        $result_code = $request["Body"]["stkCallback"]["ResultCode"];
        $result_description = $request["Body"]["stkCallback"]["ResultDesc"];

        // Check if CallbackMetadata exists and extract mpesa_receipt_number if available
        $mpesa_receipt_number = null;
        if (isset($request["Body"]["stkCallback"]["CallbackMetadata"])) {
            $callbackMetadata = $request["Body"]["stkCallback"]["CallbackMetadata"];

            // Ensure 'Item' array is present and contains the expected index for mpesa_receipt_number
            if (isset($callbackMetadata["Item"]) && isset($callbackMetadata["Item"][1]["Value"])) {
                $mpesa_receipt_number = $callbackMetadata["Item"][1]["Value"];
            }
        }

        $payment = Payment::where("checkout_request_id", $checkout_request_id)->first();
        if($payment){
            $payment->update([
                "result_code" => $result_code,
                "result_description" => $result_description,
                'mpesa_receipt_number' => $mpesa_receipt_number
            ]);
        }
    }

    public function timeout(Request $request)
    {
        $body = $request->all();
        Log::info($body);
    }

    public function result(Request $request)
    {
        $body = $request->all();
        Log::info($body);
    }

    public function c2b_register_url(Request $request)
    {
        try {
            $access_token_response = GeneralHelper::generate_mpesa_access_token($this->base_url, $this->consumer_key, $this->consumer_secret);
            $payload = [
                "ShortCode" => $this->business_short_code,
                "ResponseType" => "Completed",
                "ConfirmationURL" => $this->c2b_confirmation_url,
                "ValidationURL" => $this->c2b_validation_url,
            ];
            $path = '/mpesa/c2b/v2/registerurl';
            $endpoint = $this->base_url . $path;
            // dd($endpoint);
            if ($access_token_response["status"] == "Success") {
                $access_token = $access_token_response['data']['access_token'];
                $response = Http::withToken($access_token)->post($endpoint, $payload);
                return $response->json();
            } else {
                return $access_token_response;
            }
        } catch (\Throwable $th) {
            //throw $th;
            dd($th);
        }
    }

    public function c2b_confirmation_url(Request $request)
    {
        $body = $request->all();
        Log::info("---------Confirmation data-----------");
        Log::info($body);

        // create transaction record
        $amount = $request["TransAmount"];
        $phone_number = $request["MSISDN"];
        $mpesa_receipt_number = $request["TransID"];
        $first_name = isset($request["FirstName"]) ? $request["FirstName"] : "";
        $last_name = isset($request["LastName"]) ? $request["LastName"] : "";
        $transaction_channel = $request["TransactionType"];
        $account_number = $request["BillRefNumber"];

        if ($account_number !== "Cyclish") {
            Payment::create([
                "id" => (string)Str::uuid(),
                "amount" => $amount,
                "hashed_phone_number" => $phone_number,
                "phone_number" => $account_number,
                "mpesa_receipt_number" => $mpesa_receipt_number,
                "first_name" => $first_name,
                "last_name" => $last_name,
                "transaction_channel" => $transaction_channel,
                "account_number" => $account_number,
                "status" => "1",
                "transaction_type" => "deposit",
            ]);
        }

        return response()->json([
            "ResultCode" => "0",
            "ResultDesc" => "Accepted",
        ]);
    }

    public function c2b_validation_url(Request $request)
    {
        $body = $request->all();
        Log::info($body);
    }

    public function check_paybill_balance()
    {
        try {
            $access_token_response = GeneralHelper::generate_mpesa_access_token($this->base_url, $this->consumer_key, $this->consumer_secret);
            if ($access_token_response["status"] == "Success") {
                $access_token = $access_token_response['data']['access_token'];
                $security_credential = GeneralHelper::generate_security_credential($this->initiator_password);
                $payload = [
                    "Initiator" => $this->initiator_name,
                    "SecurityCredential" => $security_credential,
                    "CommandID" => "AccountBalance",
                    "PartyA" => $this->business_short_code,
                    "IdentifierType" => "4",
                    "ResultURL" => $this->balance_result_url,
                    "QueueTimeOutURL" => $this->queue_timeout_url,
                    "Remarks" => "Checking balance"
                ];

                $path = '/mpesa/accountbalance/v1/query';
                $endpoint = $this->base_url . $path;

                $response = Http::withToken($access_token)->withHeaders(['Content-Type' => 'application/json'])->post($endpoint, $payload);
                $json_response = $response->json();

                if (isset($json_response["errorCode"])) {
                    return response()->json([
                        "status" => "Failed",
                        "message" => $json_response["errorMessage"],
                    ]);
                } else if (isset($json_response["ResponseCode"]) && $json_response["ResponseCode"] == "0") {
                    return response()->json([
                        "status" => "Success",
                        "message" => "Request received and is awaiting processing",
                    ]);
                } else {
                    return response()->json([
                        "status" => "Failed",
                        "message" => "An error occured while making payment",
                    ]);
                }
            } else {
                return $access_token_response;
            }
        } catch (\Throwable $th) {
            return response()->json([
                "status" => "Failed",
                "message" => "An error occured while checking balance",
            ]);
        }
    }

    public function balanceResultUrl(Request $request)
    {
        $body = $request->all();
        Log::info("--------------------------------------Result balance check----------------------------------------");

        if (isset($body['Result']['ResultParameters']['ResultParameter'])) {
            $resultParameters = $body['Result']['ResultParameters']['ResultParameter'];

            $accountBalances = null;
            foreach ($resultParameters as $parameter) {
                if ($parameter['Key'] === 'AccountBalance') {
                    $accountBalances = $parameter['Value'];
                    break;
                }
            }

            if ($accountBalances) {
                $accounts = explode('&', $accountBalances);
                $balances = [];

                foreach ($accounts as $account) {
                    $parts = explode('|', $account);
                    if (count($parts) >= 4) {
                        $accountName = trim($parts[0]);
                        $balance = trim($parts[2]);
                        $balances[$accountName] = $balance;
                    }
                }

                PaybillBalance::create([
                    "id" => (string) Str::uuid(),
                    "working_account" => $balances['Working Account'] ?? '0.00',
                    "utility_account" => $balances['Utility Account'] ?? '0.00',
                    "charges_paid" => $balances['Charges Paid Account'] ?? '0.00',
                    "float_account" => $balances['Float Account'] ?? '0.00',
                    "organization_settlement_account" => $balances['Organization Settlement Account'] ?? '0.00',
                ]);
            }
        }

        Log::info("--------------------------------------Created in db----------------------------------------");
    }

    public function b2c_transfer(Request $request)
    {
        try {
            $user_id = $request->user_id;
            $password = $request->password;

            $user = User::where("id", $user_id)->first();
            $role_names = ['super_admin', 'admin', 'shop_admin'];
            $role_ids = Role::whereIn("role_id", $role_names)->pluck("id")->toArray();
            if (!$user) {
                return response()->json([
                    "status" => "Failed",
                    "message" => "User doesn't exist",
                ]);
            } else if (in_array($user->role_id, $role_ids)) {
                if (Hash::check($password, $user->password)) {
                    $access_token_response = GeneralHelper::generate_mpesa_access_token($this->base_url, $this->consumer_key, $this->consumer_secret);
                    if ($access_token_response["status"] == "Success") {
                        $access_token = $access_token_response['data']['access_token'];
                        $security_credential = GeneralHelper::generate_security_credential($this->initiator_password);
                        $phone_number = $request->phone_number;
                        $amount = $request->amount;
                        $payload = [
                            "OriginatorConversationID" => Str::uuid(),
                            "InitiatorName" => $this->initiator_name,
                            "SecurityCredential" => $security_credential,
                            "CommandID" => "BusinessPayment",
                            "Amount" => $amount,
                            "PartyA" => $this->business_short_code,
                            "PartyB" => $phone_number,
                            "Remarks" => "Funds transafer",
                            "QueueTimeOutURL" => $this->queue_timeout_url,
                            "ResultURL" => $this->b2c_transfer_result_url,
                            "Occassion" => "Funds transfer"
                        ];

                        $path = '/mpesa/b2c/v3/paymentrequest';
                        $endpoint = $this->base_url . $path;

                        $response = Http::withToken($access_token)->withHeaders(['Content-Type' => 'application/json'])->post($endpoint, $payload);
                        $json_response = $response->json();
                        Log::info($json_response);
                        if (isset($json_response["errorCode"])) {
                            return response()->json([
                                "status" => "Failed",
                                "message" => $json_response["errorMessage"],
                            ]);
                        } else if (isset($json_response["ResponseCode"]) && $json_response["ResponseCode"] == "0") {
                            //check stored record again 
                            $ConversationID = $json_response["ConversationID"];
                            $OriginatorConversationID = $json_response["OriginatorConversationID"];
                            // $res = $this->check_transfer_status($ConversationID, $OriginatorConversationID);

                            return response()->json([
                                "status" => "Success",
                                "message" => "Request received and is awaiting processing",
                            ]);
                        } else {
                            return response()->json([
                                "status" => "Failed",
                                "message" => "An error occured while making payment",
                            ]);
                        }
                    } else {
                        return $access_token_response;
                    }
                } else {
                    return response()->json([
                        "status" => "Failed",
                        "message" => "Invalid password",
                    ]);
                }
            } else {
                return response()->json([
                    "status" => "Failed",
                    "message" => "You're not authorized to perform this operation",
                ]);
            }
        } catch (\Throwable $th) {
            dd($th);
            return response()->json([
                "status" => "Failed",
                "message" => "An error occured while making payment",
            ]);
        }
    }

    public function b2c_transfer_funds_result_url(Request $request)
    {
        $body = $request->all();
        Log::info($body);

        $name = null;
        $phone_number = null;
        $amount = "0";
        $TransactionReceipt = null;
        $TransactionCompletedDateTime = null;
        $B2CUtilityAccountAvailableFunds = null;
        $B2CWorkingAccountAvailableFunds = null;
        $B2CRecipientIsRegisteredCustomer = null;
        $B2CChargesPaidAccountAvailableFunds = null;
        if (isset($body['Result']['ResultParameters']['ResultParameter'])) {
            $num_name_raw = $body["Result"]["ResultParameters"]["ResultParameter"][2]["Value"];
            $num_name_parts = explode("-", $num_name_raw);

            $phone_number = trim($num_name_parts[0]);
            $name = trim($num_name_parts[1]);
            $amount = $body["Result"]["ResultParameters"]["ResultParameter"][0]["Value"];
            $TransactionReceipt = $body["Result"]["ResultParameters"]["ResultParameter"][1]["Value"];
            $TransactionCompletedDateTime = $body["Result"]["ResultParameters"]["ResultParameter"][3]["Value"];
            $B2CUtilityAccountAvailableFunds = $body["Result"]["ResultParameters"]["ResultParameter"][4]["Value"];
            $B2CWorkingAccountAvailableFunds = $body["Result"]["ResultParameters"]["ResultParameter"][5]["Value"];
            $B2CRecipientIsRegisteredCustomer = $body["Result"]["ResultParameters"]["ResultParameter"][6]["Value"];
            $B2CChargesPaidAccountAvailableFunds = $body["Result"]["ResultParameters"]["ResultParameter"][7]["Value"];
        }

        B2CTransaction::create([
            "id" => (string)Str::uuid(),
            "name" => $name,
            "phone_number" => $phone_number,
            "amount" => $amount,
            "ResultDesc" => $body["Result"]["ResultDesc"],
            "ResultType" => $body["Result"]["ResultType"],
            "ResultCode" => $body["Result"]["ResultCode"],
            "OriginatorConversationID" => $body["Result"]["OriginatorConversationID"],
            "ConversationID" => $body["Result"]["ConversationID"],
            "TransactionID" => $body["Result"]["TransactionID"],

            "TransactionReceipt" => $TransactionReceipt,
            "TransactionCompletedDateTime" => $TransactionCompletedDateTime,
            "B2CUtilityAccountAvailableFunds" => $B2CUtilityAccountAvailableFunds,
            "B2CWorkingAccountAvailableFunds" => $B2CWorkingAccountAvailableFunds,
            "B2CRecipientIsRegisteredCustomer" => $B2CRecipientIsRegisteredCustomer,
            "B2CChargesPaidAccountAvailableFunds" => $B2CChargesPaidAccountAvailableFunds,
        ]);

        Payment::create([
            "id" => (string)Str::uuid(),
            "amount" => $amount,
            "phone_number" => $phone_number,
            "mpesa_receipt_number" => $TransactionReceipt,
            "first_name" => $name,
            "transaction_channel" => "B2C",
            "account_number" => $TransactionReceipt,
            "status" => $body["Result"]["ResultCode"] == 1 ? 0 : 1,
            "transaction_type" => "withdrawal",
            "result_description" => $body["Result"]["ResultDesc"]
        ]);

        return;
    }

    public function check_transfer_status($ConversationID, $OriginatorConversationID)
    {
        $timeout = 60;
        $interval = 1;
        $startTime = time();

        try {
            // while (time() - $startTime < $timeout) {
            Log::info("-------------Checking transfer status-------------");
            $existing = B2CTransaction::where("ConversationID", $ConversationID)->first();
            if ($existing) {
                Log::info("-------------Record found-------------");
                if ($existing->ResultCode == "0") {
                    Log::info("-------------Payment was succesful-------------");
                    return [
                        "status" => "Success",
                        "message" => "Funds transfered successfully",
                    ];
                } else {
                    Log::info("-------------Payment not successful-------------");
                    return [
                        "status" => "Failed",
                        "message" => $existing->ResultDesc,
                    ];
                }
            } else {
                return [
                    "status" => "Failed",
                    "message" => "Record not found",
                ];
            }
            //     sleep($interval);
            // }
        } catch (\Throwable $th) {
            return [
                "status" => "Failed",
                "message" => "An error occured while checking status",
            ];
        }
    }
}
