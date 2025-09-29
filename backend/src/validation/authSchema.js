const { object, string, ref } = require("yup");

// signup schema
const signUpSchema = object().shape({
    body: object().shape({
        email: string().email('Email is not valid').required('Email is required'),
        password: string().required('Password is required'),
        retype_password: string()
            .oneOf([ref('password'), null], 'Passwords must match')
            .required('Please retype your password'),
    }),
});

// verify otp schema
const verifyOtpSchema = object().shape({
    query: object().shape({
        otp: string().required('OTP is Required'),
        email: string().email('Email is not Valid!').required('Email is Required'),
    }),
})

// forget Password Validation
const forgetPasswordSchema = object().shape({
    query: object().shape({
        email: string().email('Email is not Valid!').required('Email is Required'),
    }),
})

// verify forgot Password link Validation
const verifyForgetPwdLinkSchema = object().shape({
    body: object().shape({
        email: string().required('User Email is Required'),
        pin: string().required('Pin Code is Required'),
        password: string().required('Password is required'),
    }),
});


// login Parameters Validation
const loginSchema = object().shape({
    body: object().shape({
        email: string()
            .required('Email or username is required')
            .test('emailOrUsername', 'Invalid email or username', function (value) {
                const { createError } = this;
                if (string().email().isValidSync(value)) {
                    return true; // Email is valid
                }
                if (/^[a-zA-Z0-9_]+$/.test(value)) {
                    return true; // Username is valid
                }
                return createError({ message: 'Invalid email or username' });
            }),
        password: string().required('password is Required'),
    }),
});

module.exports = {
    signUpSchema, verifyOtpSchema, loginSchema,
    forgetPasswordSchema, verifyForgetPwdLinkSchema,
};