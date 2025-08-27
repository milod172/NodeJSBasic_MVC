const supabase = require("../config/supabase")
const { hashPassword, comparePassword, formatPhoneFromUserName } = require("../utils/helper")
const { createToken } = require('../utils/jwt')

module.exports = {
    signUp: async (req, res) => {
        const { user_name, password, role_type } = req.body

        try {
            //Check Role
            const { data: role, errorRole } = await supabase
                .from("Roles")
                .select()
                .ilike("type", role_type)
                .maybeSingle();

            if (!role) {
                return res.status(404).json({ message: `Không tìm thấy role ${role_type}` });
            }

            //Check Exist User
            const { data: existUser, errorExistUser } = await supabase
                .from("Users")
                .select("user_name")
                .eq("user_name", user_name)
                .maybeSingle();

            if (existUser) {
                return res.status(400).json({ message: "User name đã tồn tại" });
            }

            //Create User
            const { data: signUp, errorSignUp } = await supabase
                .from("Users")
                .insert({
                    user_name: user_name,
                    password: await hashPassword(password),
                    role_id: role.id,
                    phone: await formatPhoneFromUserName(user_name)
                });

            if (errorSignUp) {
                return res.status(400).json({ message: "Đăng ký thất bại" })
            } else {
                return res.status(200).json({ message: "Đăng ký tài khoản thành công" })
            }

        } catch (err) {
            return res.status(500).json({ message: err.message });
        }
    },

    login: async (req, res) => {
        const { user_name, password } = req.body;

        try {
            const { data: existUser, err } = await supabase
                .from("Users")
                .select('*, role_name: Roles(type)')
                .eq("user_name", user_name)
                .maybeSingle();

            if (!existUser) {
                return res.status(404).json({ message: "User name không tồn tại" });
            }

            if (!await comparePassword(password, existUser.password)) {
                return res.status(404).json({ message: "Mật khẩu không đúng" });
            } else {
                const payload = {
                    id: existUser.id,
                    role_id: existUser.role_id,
                    role_name: existUser.role_name
                }

                var token = createToken(payload)

                return res.status(200).json({ message: "Đăng nhập thành công", token: token })
            }


        } catch (err) {
            return res.status(500).json({ message: err.message });
        }
    }

}