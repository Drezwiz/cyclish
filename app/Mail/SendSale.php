<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class SendSale extends Mailable
{
    use Queueable, SerializesModels;

    public $order;
    public $order_items;

    public function __construct($order,$order_items)
    {
        $this->order = $order;
        $this->order_items = $order_items;
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Custom Jerseys Sale',
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'mails.sale',
        );
    }

    public function attachments(): array
    {
        return [];
    }
}
