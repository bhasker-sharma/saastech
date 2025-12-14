<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Quote Request Received</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
        }
        .content {
            background: #f8f9fa;
            padding: 30px;
            border-radius: 0 0 10px 10px;
        }
        .info-box {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            border-left: 4px solid #667eea;
        }
        .info-row {
            margin: 10px 0;
        }
        .label {
            font-weight: bold;
            color: #667eea;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            color: #666;
            font-size: 14px;
        }
        .btn {
            display: inline-block;
            padding: 12px 30px;
            background: #667eea;
            color: white;
            text-decoration: none;
            border-radius: 5px;
            margin: 20px 0;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Quote Request Received!</h1>
    </div>
    
    <div class="content">
        <p>Dear {{ $quote->full_name }},</p>
        
        <p>Thank you for your interest in Systech's services. We have successfully received your quote request and our team will review it shortly.</p>
        
        <div class="info-box">
            <h3 style="margin-top: 0; color: #667eea;">Your Quote Request Details:</h3>
            
            <div class="info-row">
                <span class="label">Project Type:</span> {{ $quote->project_type }}
            </div>
            
            @if($quote->company)
            <div class="info-row">
                <span class="label">Company:</span> {{ $quote->company }}
            </div>
            @endif
            
            @if($quote->budget)
            <div class="info-row">
                <span class="label">Budget Range:</span> {{ $quote->budget }}
            </div>
            @endif
            
            @if($quote->timeline)
            <div class="info-row">
                <span class="label">Timeline:</span> {{ $quote->timeline }}
            </div>
            @endif
            
            <div class="info-row">
                <span class="label">Project Details:</span><br>
                {{ $quote->project_details }}
            </div>
        </div>
        
        <h3>What Happens Next?</h3>
        <ul>
            <li>Our team will review your requirements within 24 hours</li>
            <li>We'll reach out to discuss your project in detail</li>
            <li>You'll receive a customized proposal tailored to your needs</li>
        </ul>
        
        <p>In the meantime, feel free to explore our case studies and learn more about our expertise at <a href="{{ config('app.url') }}">systech.in</a></p>
        
        <div class="footer">
            <p><strong>Systech</strong><br>
            Precision Engineering for Global Clients<br>
            Email: info@systech.in<br>
            Bangalore, Karnataka, India</p>
            
            <p style="font-size: 12px; color: #999;">
                This is an automated confirmation email. Please do not reply to this email.
            </p>
        </div>
    </div>
</body>
</html>
