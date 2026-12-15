const Category = require("../models/Category");
const Course = require("../models/Course");
const mongoose = require("mongoose");

//Create Tag Handler Function
exports.createCategory = async(req,res) =>{
    try{
        //fetch Data From user
        const {name,description} = req.body;

        //validate the All Field
        if(!name || !description){
            return res.status(400).json({
                success : false,
                message : " All Fields Are Required",
            });
        }

        //Create Entry In DB
        const  categoryDetails = await Category.create({
            name : name,
            description : description,
        });
        console.log(categoryDetails);

        //return response
        return res.status(200).json({
            success:true,
            message : "Category Is Created Successfully",
            categoryDetails,
        });



    } catch(error){
        console.log(error);
        return res.status(500).json({
            success : false,
            message : error.message,
        });
    }
}


// Create getAllCategory handler Function
exports.showAllCategory = async(req,res) =>{
    try{
        //getAll Tags from DB
        const allCategory = await Category.find({},{name : true, description : true});
        console.log(allCategory);

        //return res
        return res.status(200).json({
            success:true,
            message : "All Tags Fetch Successfully",
            allCategory,
        });

    } catch(error){
        return res.status(500).json({
            success : false,
            message : error.message,
        });
    }
}

// CategoryPageDetails Handler


exports.categoryPageDetails = async (req, res) => {
  try {
    const { categoryId } = req.body;

    // Validate Category ID
    if (!categoryId || !mongoose.Types.ObjectId.isValid(categoryId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Category ID",
      });
    }

    // Fetch selected category and its courses + instructors
    const selectedCategory = await Category.findById(categoryId)
      .populate({
        path: "courses",
        populate: {
          path: "courseInstructor",
        },
      })
      .exec();

    if (!selectedCategory) {
      return res.status(404).json({
        success: false,
        message: "Category Not Found",
      });
    }

    // Fetch other categories and their courses + instructors
    const differentCategory = await Category.find({
      _id: { $ne: categoryId },
    })
      .populate({
        path: "courses",
        populate: {
          path: "courseInstructor",
        },
      })
      .exec();

    // Find category with highest total enrollments
    const topEnrolledCategory = await Course.aggregate([
      {
        $project: {
          category: 1,
          enrollmentCount: {
            $size: {
              $ifNull: ["$studentEnrolled", []],
            },
          },
        },
      },
      {
        $group: {
          _id: "$category",
          totalEnrollments: {
            $sum: "$enrollmentCount",
          },
        },
      },
      {
        $match: {
          totalEnrollments: { $gt: 0 },
        },
      },
      {
        $sort: {
          totalEnrollments: -1,
        },
      },
      {
        $limit: 1,
      },
      {
        $lookup: {
          from: "categories",
          localField: "_id",
          foreignField: "_id",
          as: "categoryDetails",
        },
      },
      {
        $unwind: "$categoryDetails",
      },
      {
        $project: {
          _id: 0,
          categoryDetails: 1,
          totalEnrollments: 1,
        },
      },
    ]);

    return res.status(200).json({
      success: true,
      data: {
        selectedCategory,
        differentCategory,
        topEnrolledCategory: topEnrolledCategory[0] || null,
      },
    });

  } catch (error) {
    console.error("CATEGORY PAGE DETAILS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
