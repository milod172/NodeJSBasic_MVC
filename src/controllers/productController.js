const supabase = require("../config/supabase")

module.exports = {
    getAllProducts: async (req, res) => {
        try {

            const { data, error } = await supabase
                .from('Products')
                .select('*')
                .order('id', { ascending: true });

            return res.status(200).json(data);

        } catch (error) {
            return res.status(400).json({ message: error.message })
        }
    },

    getProduct: async (req, res) => {
        const { id } = req.params;

        try {
            const { data, error } = await supabase
                .from('Products')
                .select('*, category:Categories(category_name)')
                .eq('id', id)
                .maybeSingle();

            if (!data || data.length === 0) {
                return res.status(404).json({ message: `Không tìm thấy sản phẩm id: ${id}` });
            }

            const productDTO = {
                product_name: data.product_name,
                price: data.price,
                category_name: data.category.category_name
            };

            return res.status(200).json(productDTO);
        } catch (error) {
            return res.status(400).json({ message: error.message })
        }
    },

    createProduct: async (req, res) => {
        const { product_name, price, category_id } = req.body;

        try {

            const { data, errorInsert } = await supabase
                .from('Products')
                .insert([{
                    product_name: product_name || "",
                    price: price || 0,
                    category_id: category_id || null
                }]);

            if (errorInsert) {
                return res.status(400).json({ message: errorInsert.message });
            }

            return res.status(201).json({ message: "Thêm sản phẩm thành công", data: data });

        } catch (err) {
            return res.status(400).json({ message: err.message });
        }
    },

    updateProduct: async (req, res) => {
        const { id } = req.params;
        const { product_name, price, category_id } = req.body;

        try {
            const { data, errorUpdate } = await supabase
                .from('Products')
                .update([{
                    product_name: product_name || "",
                    price: price || 0,
                    category_id: category_id || null
                }])
                .eq('id', id)
                .select('product_name, price, category:Categories(category_name)');

            if (errorUpdate) {
                return res.status(500).json({ message: errorUpdate.message })
            }

            if (!data || data.length === 0) {
                return res.status(404).json({ message: `Không tìm thấy sản phẩm id: ${id}` });
            }

            return res.status(200).json({ message: "Cập nhật sản phẩm thành công", data: data });

        } catch (err) {
            return res.status(500).json({ message: err.message });
        }
    },

    deleteProduct: async (req, res) => {
        const { id } = req.params;

        try {
            const { data, errorDelete } = await supabase
                .from('Products')
                .delete()
                .eq("id", id)
                .select();

            console.log(data)
            if (errorDelete) {
                return res.status(500).json({ message: errorDelete.message })
            }

            if (!data || data.length === 0) {
                return res.status(404).json({ message: `Không tìm thấy sản phẩm id: ${id}` });
            }

            return res.status(200).json({ message: "Xóa sản phẩm thành công", data: data });

        } catch (err) {
            return res.status(500).json({ message: err.message });
        }
    }

}