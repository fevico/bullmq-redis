import { Resend } from 'resend';

const resend = new Resend(`${process.env.RESEND_API_KEY}`);

export const sendEmail = async (to: string, subject: string, body: string) => {
    try {
    const { data, error } = await resend.emails.send({
    from: `${process.env.EMAIL_FROM}`,
    to: [to],
    subject,
    html: body,
  });
 
  if (error) {
    return console.error({ error });
  }

  console.log({ data });

    } catch (error) {
        console.log("error from email", error)
    }
}