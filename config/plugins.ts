// config/plugins.js
export default () => ({
  "users-permissions": {
    config: {
      jwt: {
        expiresIn: "55m",
      },
    },
  },
  email: {
    config: {
      provider: "nodemailer",
      providerOptions: {
        host: "smtp.gmail.com",
        port: 587,
        secure: false, // true for 465, false for other ports
        auth: {
          user: process.env.EMAIL_USERNAME,
          pass: process.env.EMAIL_PASSWORD,
        },
      },
      settings: {
        defaultFrom: process.env.EMAIL_FROM,
        defaultReplyTo: process.env.EMAIL_FROM,
      },
    },
  },
});
