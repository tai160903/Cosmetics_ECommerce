const registerTemplate = ({ name, verificationLink } = {}) => {
  return `
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Đăng ký tài khoản</title>
        <style>
            :root {
                color-scheme: light;
            }
            body {
                margin: 0;
                padding: 0;
                background: #f6f7fb;
                font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
                color: #1f2a44;
            }
            .register {
                width: 100%;
                padding: 32px 16px;
                background: #f6f7fb;
            }
            .register__card {
                max-width: 600px;
                margin: 0 auto;
                background: #ffffff;
                border-radius: 16px;
                box-shadow: 0 10px 30px rgba(31, 42, 68, 0.08);
                overflow: hidden;
            }
            .register__header {
                padding: 28px 32px 16px;
                background: linear-gradient(120deg, #ff7bbf, #ffb2d9);
                color: #ffffff;
            }
            .register__title {
                font-size: 22px;
                font-weight: 700;
                margin: 0 0 6px;
            }
            .register__subtitle {
                font-size: 14px;
                margin: 0;
                opacity: 0.9;
            }
            .register__body {
                padding: 28px 32px 32px;
            }
            .register__greeting {
                font-size: 16px;
                margin: 0 0 12px;
            }
            .register__text {
                font-size: 14px;
                line-height: 1.6;
                margin: 0 0 18px;
                color: #3a4765;
            }
            .register__info {
                background: #fff0f7;
                border: 1px dashed #ff7bbf;
                border-radius: 12px;
                padding: 16px;
                margin: 18px 0 20px;
                color: #a63c6f;
                font-size: 13px;
            }
            .register__note {
                font-size: 12px;
                color: #7a859e;
                margin: 0;
            }
            .register__cta {
                display: inline-block;
                margin-top: 14px;
                padding: 12px 20px;
                background: #ff7bbf;
                color: #ffffff !important;
                text-decoration: none;
                border-radius: 999px;
                font-size: 14px;
                font-weight: 600;
            }
            .register__footer {
                padding: 18px 32px 28px;
                background: #fafbfe;
                border-top: 1px solid #eef1f6;
                font-size: 12px;
                color: #7a859e;
            }
            .register__brand {
                font-weight: 600;
                color: #1f2a44;
            }
            .register__divider {
                height: 1px;
                background: #eef1f6;
                margin: 18px 0;
            }
            @media (max-width: 520px) {
                .register__header,
                .register__body,
                .register__footer {
                    padding-left: 20px;
                    padding-right: 20px;
                }
            }
        </style>
    </head>
    <body>
        <div class="register">
            <div class="register__card">
                <div class="register__header">
                    <h1 class="register__title">Đăng ký tài khoản</h1>
                    <p class="register__subtitle">Chào mừng bạn đến với hệ thống của chúng tôi</p>
                </div>
                <div class="register__body">
                    <p class="register__greeting">Xin chào ${name || "bạn"},</p>
                    <p class="register__text">
                        Cảm ơn bạn đã tạo tài khoản mới. Tài khoản của bạn đã được ghi nhận
                        thành công. Để hoàn tất đăng ký, vui lòng xác minh email của bạn.
                    </p>
                    ${
                      verificationLink
                        ? `<a class="register__cta" href="${verificationLink}">Xác minh email</a>`
                        : ""
                    }
                    <div class="register__info">
                        Nếu bạn không thực hiện đăng ký này, hãy bỏ qua email này hoặc liên hệ
                        ngay với bộ phận hỗ trợ để được trợ giúp.
                    </div>
                    <div class="register__divider"></div>
                    <p class="register__note">
                        Email này được gửi tự động, vui lòng không phản hồi trực tiếp.
                    </p>
                </div>
                <div class="register__footer">
                    Trân trọng,<br />
                    <span class="register__brand">Cosmetics Ecommerce</span>
                </div>
            </div>
        </div>
    </body>
</html>
        `;
};

module.exports = registerTemplate;
