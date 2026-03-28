import User from "../models/user.model.js";
import Policy from "../models/Policy.model.js";
import ScheduledMessage from "../models/ScheduledMessage.model.js";

export const userDetails = async (req, res) => {
    try {
        const { username } = req.params;

        if (!username) {
            return res.status(400).json({ error: "username is required" });
        }

        const data = await User.aggregate([
            { $match: {  
                username: { $regex: username, $options: "i" }  // LIKE %username%
              } 
            },

            {
                $lookup: {
                    from: "policys",
                    localField: "_id",
                    foreignField: "userId",
                    as: "policies"
                }
            }
        ]);

        return res.status(200).send({
            success: "Successfull list",
            data
        });

    } catch (err) {
        return res.status(500).send({ error: err.message });
    }
};
