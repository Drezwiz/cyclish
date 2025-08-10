<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Custom Jersey Receipt</title>

    <style>
        /* Add any necessary CSS styling here */
    </style>
</head>

<body>
    <p>
        <strong>Hello {{ $order->user->first_name }} {{ $order->user->last_name }}</strong>,
        <br />
        <br />
        This is a confirmation message that we have received your payment and your order
        <strong>{{ $order->reference_number }}</strong> has been successfully processed.
        You will receive a call from our representatives on the delivery process. In case you have any questions, you can
        reach out to us at:
        <br />
        <br />
        <strong>Email: cyclishkenya@gmail.com</strong>
        <br />
        <strong>Phone Call: +254742836404</strong>
        <br />
        <strong>WhatsApp: +254742836404</strong>
        <br />
        <strong>Instagram: @cyclishkenya</strong>
        <br />
        <strong>Twitter: @cyclishke</strong>
        <br />
        <strong>Facebook: @cyclishkenya</strong>
        <br />
        <br />
        <i>**This is an auto-generated email. Please don't reply to this message.
            For enquiries, contact our customer service team:
            <strong>cyclishkenya@gmail.com</strong></i>
    </p>
</body>

</html>
