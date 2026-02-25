const GoogleStrategy = require("passport-google-oauth20").Strategy;
const passport = require("passport");
const User = require("../models/user");
const bcrypt = require("bcrypt");
const Crypto = require("crypto");

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user, done) => {
  done(null, user);
});

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID, // google client id
      clientSecret: process.env.GOOGLE_CLIENT_SECRET, // google client secret
      callbackURL: "http://localhost:8080/api/auth/google/callback",
    },

    async function (accessToken, refreshToken, profile, done) {
      try {
        const user = await User.findOne({ email: profile.emails[0].value });
        if (!user) {
          // Create a new user without a password for Google-authenticated users
          const hashPassword = await bcrypt.hash(
            Crypto.randomBytes(16).toString("hex"),
            10,
          );
          await User.create({
            email: profile.emails[0].value,
            name: profile.displayName,
            password: hashPassword, // Set an empty password or remove it
          });
        }
        done(null, user);
      } catch (error) {
        return done(error, false);
      }
    },
  ),
);
