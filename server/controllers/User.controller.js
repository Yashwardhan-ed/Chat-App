import User from "../models/User.model";


const getUserProfile = async (req, res) => {

}

// const userSearch = async (req, res) => {
//     const { username } = req.body;
//     try {
//         const result = await User.find(
//             { $text: { $search: username } },
//             { textScore: { $meta: 'textScore'} }
//         ).sort({textScore: -1})
//         res.status(200).json(result);
//     } catch(error) {
//         res.status(500).json({message: "Internal Server Error"})
//     }
// }

const methods = { getUserProfile }
export default methods;