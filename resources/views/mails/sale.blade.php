<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Custom Jersey Sale</title>
  </head>

  <body>
    <div>
      <h2>Hello, Isaac</h2>
      <p>
        You have a new order payment at Cyclish. Find the breakdown
        below:
      </p>
      <br />

      <strong>Product Details</strong>
      <ul>
        @foreach ($order_items as $item)
        <li>Product Name: <strong>{{ $item->product->name }}</strong></li>
        <li>
            Product URL:
            <strong>
                <a href="{{ 'https://cyclish.co.ke/jersey/' . $item->product->slug }}">
                    https://cyclish.co.ke/jersey/{{ $item->product->slug }}
                </a>
            </strong>
        </li>

        <li>
          Color: <strong>{{ $item->color }}</strong>
        </li>
        <li>
          Size: <strong>{{ $item->size }}</strong>
        </li>
        <li>
          Quantity: <strong>{{ $item->quantity }}</strong>
        </li>
        <li>
          Price: <strong>KSH. {{ $item->amount }}</strong>
        </li>
        @endforeach
      </ul>

      <strong>Customer Details</strong>
      <ul>
          <li>
            Full Name:
            <strong>{{ $order->user->first_name }} {{ $order->user->last_name }}</strong>
          </li>
          <li>Phone Number: <strong><a href="tel:+{{ $order->user->phone_number }}">{{ $order->user->phone_number }}</a></strong></li>
          <li>Email: <strong>{{ $order->user->email }}</strong></li>
      </ul>

      @if(isset($order->shipping_address->pickup_mtaani_agent_id))
      <strong>Delivery Details</strong>
      <ul>
          <li>
            Delivery Method:
            <strong> Pickup Mtaani</strong>
          </li>
          <li>Location: <strong>{{ $order->shipping_address->pickup_mtaani_agent->location->location_name }}</strong></li>
          <li>Agent: <strong>{{ $order->shipping_address->pickup_mtaani_agent->agent_name }}</strong></li>
          <li>Delivery Cost: <strong>{{ $order->shipping_address->pickup_mtaani_agent->location->delivery_cost }}</strong></li>
      </ul>
      @else
      <p>No delivery location specified</p>
      @endif
    </div>
  </body>
</html>
