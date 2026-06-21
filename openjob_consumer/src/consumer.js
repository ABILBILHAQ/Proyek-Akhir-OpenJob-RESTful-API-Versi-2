require("dotenv").config();
const amqplib = require("amqplib");
const nodemailer = require("nodemailer");
const pool = require("./utils/database");

const QUEUE_NAME = "application_queue";

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: parseInt(process.env.MAIL_PORT),
  secure: false,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASSWORD,
  },
});

const processMessage = async (applicationId) => {
  const result = await pool.query(
    `SELECT 
       a.id AS application_id,
       a.applied_at,
       u.email AS applicant_email,
       u.fullname AS applicant_name,
       j.title AS job_title,
       owner.email AS owner_email
     FROM applications a
     JOIN users u ON a.user_id = u.id
     JOIN jobs j ON a.job_id = j.id
     JOIN users owner ON j.user_id = owner.id
     WHERE a.id = $1`,
    [applicationId],
  );

  if (result.rows.length === 0) {
    console.log("Application tidak ditemukan:", applicationId);
    return;
  }

  const data = result.rows[0];

  await transporter.sendMail({
    from: `"OpenJob" <${process.env.MAIL_USER}>`,
    to: data.owner_email,
    subject: `Lamaran Baru untuk Posisi ${data.job_title}`,
    html: `
      <h2>Ada Lamaran Baru!</h2>
      <p>Seseorang telah melamar posisi <strong>${data.job_title}</strong>.</p>
      <ul>
        <li><strong>Email Pelamar:</strong> ${data.applicant_email}</li>
        <li><strong>Nama Pelamar:</strong> ${data.applicant_name}</li>
        <li><strong>Tanggal Lamaran:</strong> ${new Date(data.applied_at).toLocaleString("id-ID")}</li>
      </ul>
    `,
  });

  console.log(`Email terkirim ke ${data.owner_email}`);
};

const startConsumer = async () => {
  try {
    const connection = await amqplib.connect({
      hostname: process.env.RABBITMQ_HOST || "localhost",
      port: parseInt(process.env.RABBITMQ_PORT) || 5672,
      username: process.env.RABBITMQ_USER || "guest",
      password: process.env.RABBITMQ_PASSWORD || "guest",
    });

    const channel = await connection.createChannel();
    await channel.assertQueue(QUEUE_NAME, { durable: true });
    channel.prefetch(1);

    console.log("Consumer aktif, menunggu pesan...");

    channel.consume(QUEUE_NAME, async (msg) => {
      if (!msg) return;
      try {
        const payload = JSON.parse(msg.content.toString());
        console.log("Pesan diterima:", payload);
        await processMessage(payload.application_id);
        channel.ack(msg);
      } catch (err) {
        console.error("Error memproses pesan:", err.message);
        channel.nack(msg, false, false);
      }
    });
  } catch (err) {
    console.error("Consumer gagal start:", err.message);
    setTimeout(startConsumer, 5000);
  }
};

startConsumer();
