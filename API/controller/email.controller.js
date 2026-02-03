import nodemailer from "nodemailer";

const sendMail = async(email, link, type) => {
  let subject = "";
  let heading = "";
  let message = "";
  let buttonText = "";

  if (type === "VERIFY_EMAIL") {
    subject = "Verify your Email - Smart Study Planner";
    heading = "Verify Your Email Address";
    message = `
      Welcome to <strong>Smart Study Planner</strong> 👋 <br/>
      Click the button below to verify your email and activate your account.
    `;
    buttonText = "Verify Email";
  }
  if (type === "RESET_PASSWORD") {
    subject = "Reset your Password - Smart Study Planner";
    heading = "Reset Your Password";
    message = `
      We received a request to reset your password. <br/>
      Click the button below to set a new password.
      <br/><br/>
      <strong>This link will expire in 15 minutes.</strong>
    `;
    buttonText = "Reset Password";
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'sagarpatel.4892@gmail.com',
      pass: 'psbj bljf wrem zukt'   // APP PASSWORD
    }
  });
  await transporter.sendMail({
    from: `"Smart Study Planner" <sagarpatel.4892@gmail.com>`,
    to: email,
    subject: subject,
    html: `
      <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:30px;">
        <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 4px 10px rgba(0,0,0,0.1);">

          <!-- Header -->
          <div style="background:#22c55e; padding:20px; text-align:center;">
            <h1 style="color:#ffffff; margin:0;">Smart Study Planner</h1>
          </div>

          <!-- Body -->
          <div style="padding:30px; color:#333;">
            <h2 style="margin-top:0;">Verify Your Email Address</h2>
            <p>
              Welcome to <strong>Smart Study Planner</strong> 👋 <br/>
              Click the button below to verify your email and activate your account.
            </p>

            <div style="text-align:center; margin:30px 0;">
              <a href="${link}"
                style="
                  background:#22c55e;
                  color:#ffffff;
                  padding:12px 25px;
                  text-decoration:none;
                  border-radius:5px;
                  font-size:16px;
                  display:inline-block;
                ">
                Verify Email
              </a>
            </div>

            <p style="font-size:14px; color:#666;">
              If you did not create an account, you can safely ignore this email.
            </p>
          </div>

          <!-- Footer -->
          <div style="background:#f1f5f9; padding:15px; text-align:center; font-size:13px; color:#777;">
            © ${new Date().getFullYear()} Smart Study Planner <br/>
            Need help? Contact us at <a href="mailto:support@smartstudyplanner.com">support@smartstudyplanner.com</a>
          </div>

        </div>
      </div>
    `
  });
}

export default sendMail;