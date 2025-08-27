// import { text } from "body-parser";
// import { textExtracter, upload } from "../../MiddleWare/textExtracter.js";

export const fileController = async(req, res) => {
  try {
      return res.status(200).json({ data: req.file.filename });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

