import nodemailer from "nodemailer";

const { UKRNET_USER, UKRNET_PASS, BASE_URL } = process.env;
console.log("MAIL:", UKRNET_USER, UKRNET_PASS);
const transport = nodemailer.createTransport({
  host: "smtp.ukr.net",
  port: 465,
  secure: true,
  auth: {
    user: UKRNET_USER,
    pass: UKRNET_PASS,
  },
  logger: true,
  debug: true,
});

export const sendEmail = async (to, token) => {
  const verifyLink = `${BASE_URL}/api/auth/verify/${token}`;

  await transport.sendMail({
    from: UKRNET_USER,
    to,
    subject: "Email verification",
    html: `<p>Для підтвердження email перейдіть за посиланням:</p>
           <a href="${verifyLink}">${verifyLink}</a>`,
  });
};
