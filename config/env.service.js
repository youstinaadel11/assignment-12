import dotenv from 'dotenv'
import path from 'path'
dotenv.config({path:path.resolve('./config/.env')})

const port = process.env.port
const mood = process.env.mood
const salt = process.env.salt
const adminSignature = process.env.adminsignature
const userSignature = process.env.usersignature
const adminRefreshTokenSignature = process.env.adminrefreshtoken
const userRefreshTokenSignature = process.env.userrefreshtoken
const googleAppPassword = process.env.google_app_password
const googleAccountEmail = process.env.google_account_email
const serverUrl = process.env.server_url
const googleClientId = process.env.google_client_id
const redisUrl = process.env.REDIS_URL

export const env={
    port,
    mood,
    salt,
    adminSignature,
    userSignature,
    adminRefreshTokenSignature,
    userRefreshTokenSignature,
    googleAppPassword,
    googleAccountEmail,
    serverUrl,
    googleClientId,
    redisUrl

}




