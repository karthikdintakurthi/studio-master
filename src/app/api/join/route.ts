import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, schoolEmail, personalEmail, schoolId, reasonToJoin } = body;

    // Validate required fields
    if (!name || !schoolEmail) {
      return NextResponse.json(
        { error: 'Name and school email are required' },
        { status: 400 }
      );
    }

    // Create transporter (using Gmail as example - you can configure for your email provider)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // Use app password for Gmail
      },
    });

    // Email content for admin notification
    const adminEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
          New SHIFT Membership Application
        </h2>
        
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #007bff; margin-top: 0;">Application Details</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>School Email:</strong> <a href="mailto:${schoolEmail}">${schoolEmail}</a></p>
          ${personalEmail ? `<p><strong>Personal Email:</strong> <a href="mailto:${personalEmail}">${personalEmail}</a></p>` : ''}
          ${schoolId ? `<p><strong>School ID:</strong> ${schoolId}</p>` : ''}
          ${reasonToJoin ? `<p><strong>Reason to Join:</strong></p><p style="background-color: white; padding: 15px; border-radius: 5px; border-left: 4px solid #007bff;">${reasonToJoin}</p>` : ''}
        </div>
        
        <div style="background-color: #e7f3ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0; color: #0066cc;">
            <strong>Next Steps:</strong> Please follow up with this applicant within 2-3 business days.
          </p>
        </div>
        
        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="color: #666; font-size: 12px; text-align: center;">
          This email was sent from the SHIFT membership application form.
        </p>
      </div>
    `;

    // Email content for applicant confirmation
    const applicantEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #007bff; text-align: center;">
          Welcome to SHIFT! 🌟
        </h2>
        
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p>Hi ${name},</p>
          
          <p>Thank you for your interest in joining SHIFT at Clarksburg High School! We're excited about your application to be part of our wellness community.</p>
          
          <p><strong>What happens next?</strong></p>
          <ul>
            <li>Our team will review your application</li>
            <li>You'll hear back from us within 2-3 business days</li>
            <li>We'll send you information about upcoming meetings and events</li>
          </ul>
          
          <p>If you have any questions, feel free to reach out to us at any time.</p>
          
          <p>Welcome to the wellness journey!</p>
          
          <p>Best regards,<br>
          The SHIFT Team<br>
          Clarksburg High School</p>
        </div>
        
        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="color: #666; font-size: 12px; text-align: center;">
          This is an automated confirmation email. Please do not reply to this message.
        </p>
      </div>
    `;

    // Send email to admin
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
      subject: `New SHIFT Membership Application - ${name}`,
      html: adminEmailHtml,
    });

    // Send confirmation email to applicant
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: schoolEmail,
      subject: 'Welcome to SHIFT - Application Received!',
      html: applicantEmailHtml,
    });

    // If personal email is provided and different from school email, send confirmation there too
    if (personalEmail && personalEmail !== schoolEmail) {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: personalEmail,
        subject: 'Welcome to SHIFT - Application Received!',
        html: applicantEmailHtml,
      });
    }

    return NextResponse.json(
      { message: 'Application submitted successfully and emails sent!' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Email sending error:', error);
    return NextResponse.json(
      { error: 'Failed to send email. Please try again.' },
      { status: 500 }
    );
  }
}
