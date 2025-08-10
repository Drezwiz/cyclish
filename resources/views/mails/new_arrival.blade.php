<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Jersey Material</title>
    <link href="https://fonts.googleapis.com/css2?family=Exo+2:wght@400;700&display=swap" rel="stylesheet">
    <style>
        body, table, td, a {
            font-family: 'Exo 2', Arial, sans-serif;
        }
        body {
            margin: 0;
            padding: 0;
            background-color: #514343;
        }
        .container {
            max-width: 600px;
            background-color: white;
            margin: auto;
            padding: 0;
            width: 100%;
        }
        .title {
            text-align: center;
            font-size: 40px;
            font-weight: bolder;
            padding: 24px;
            background-color: black;
            color: white
        }
        .black-bar h2 {
            display: inline-block;
            margin: 0 10px;
        }
        .image-container img {
            width: 100%;
            height: auto;
            display: block;
        }
        .content {
            background-color: black;
            color: white;
            text-align: center;
            padding: 24px;
        }

        .footer {
            background-color: rgb(39, 39, 39);
            color: white;
            text-align: center;
            padding: 24px;
        }
        .content p {
            font-size: 14px;
            color: rgb(241, 241, 241);
        }
        .button {
            display: inline-block;
            background-color: white;
            color: black;
            border-radius: 50px;
            padding: 15px 40px;
            font-weight: bold;
            text-decoration: none;
            margin-top: 20px;
        }
        .b-tit {
            font-weight: bolder;
            font-size: 30px;
            line-height: 1.2;
        }
        .link{
            color: white
        }
        @media screen and (max-width: 600px) {
            .title {
                font-size: 24px;
            }
            .b-tit {
                font-size: 20px;
            }
            .button {
                padding: 10px 30px;
            }
        }
    </style>
</head>
<body>
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
        <tr>
            <td align="center">
                <table role="presentation" class="container" cellspacing="0" cellpadding="0" border="0">
                    <tr>
                        <td class="title">
                           JERSEY SALE
                        </td>
                    </tr>
                   
                    <tr>
                        <td class="image-container">
                           <img src="{{ asset('/end-of-season-custom-jersey-sale-ad.png') }}" alt="New Jersey Material">
                        </td>
                    </tr>
                    <tr>
                        <td class="content">
                            <h3 class="b-tit">End of season custom jersey sale alert!</h3>
                            <p>
                               As we come to the end of the football season, we bring you our jersey sale from as low as 
                               <strong>KSH. 999.</strong> Sale runs from <strong>5th May - 25th May 2025.</strong>
                               You can purchase directly on our website  <a href="https://cyclish.co.ke/" class="link">cyclish.co.ke </a>
                            </p>
                            <a href="https://cyclish.co.ke" class="button">SHOP NOW</a>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>
</body>
</html>

