import {
    betterAuth
} from 'better-auth';
import { magicLink } from 'better-auth/plugins/magic-link';
import Database from "better-sqlite3";
import { transporter } from './email-transporter';

export const auth = betterAuth({
    database: new Database("./sqlite.db"),
    // socialProviders: {
    //     google: {
    //         clientId: process.env.GOOGLE_CLIENT_ID!,
    //         clientSecret: process.env.GOOGLE_CLIENT_SECRET!
    //     },
    //     microsoft: {
    //         clientId: process.env.MICROSOFT_CLIENT_ID!,
    //         clientSecret: process.env.MICROSOFT_CLIENT_SECRET!
    //     },
    //     discord: {
    //         clientId: process.env.DISCORD_CLIENT_ID!,
    //         clientSecret: process.env.DISCORD_CLIENT_SECRET!
    //     },
    //     facebook: {
    //         clientId: process.env.FACEBOOK_CLIENT_ID!,
    //         clientSecret: process.env.FACEBOOK_CLIENT_SECRET!
    //     }
    // },
    plugins: [
        magicLink({
            async sendMagicLink({email, url, token}) {
                await transporter.sendMail({
                    from: process.env.SMTP_TRANSPORT_USER,
                    to: email,
                    subject: "Hello ✔",
                    text: "Hello world?", // plain‑text body
                    html: `<b>Le lien pour vous connecter ${url}</b>`, // HTML body
                  });
            },
        }),

    ]
    /** if no database is provided, the user data will be stored in memory.
     * Make sure to provide a database to persist user data **/
});