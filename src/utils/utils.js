
export function generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

export function getOtp(otp) {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>OTP Verification</title>

        <style>
            body {
                font-family: Arial, sans-serif;
                background-color: #f4f4f4;
                text-align: center;
                padding: 30px;
            }

            .container {
                background-color: #fff;
                padding: 20px;
                border-radius: 5px;
                box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            }

            .otp {
                font-size: 24px;
                font-weight: bold;
                color: #333;
            }
        </style>
    </head>

    <body>
        <div class="container">
            <h1>OTP Verification</h1>
            <p>Your OTP is:</p>
            <p class="otp">${otp}</p>
        </div>
    </body>
    </html>
    `;
}


