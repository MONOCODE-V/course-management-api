import { validationResult } from "express-validator";
import { Course } from "../data/coursesSchema.js";
import expressAsyncHandler from "express-async-handler";
export const getAllCourses = expressAsyncHandler(async (req, res) => {
  const reqQuery = req.query;
  
  const page = parseInt(reqQuery.page) || 1;
  const limit = parseInt(reqQuery.limit) || 10;
  const skip = (page - 1) * limit;

  const courses1 = await Course.find().limit(limit).skip(skip);
  res.status(200).json({
    status: "success",
    data: {
      courses: courses1
    }
  });
});

export const getCourseById = expressAsyncHandler(async (req, res) => {
  if (req.params.courseId === "test-async-error") {
    throw new Error("🧪 This is a test error to check async handler!");
  }
  
  const id = req.params.courseId;
  const course = await Course.findOne({ _id: id });
  if (!course) {
    return res.status(404).json({
      status: "fail",
      data: {
        courseId: "Course not found"
      }
    });
  }
  res.status(200).json({
    status: "success",
    data: {
      course: course
    }
  });
}); 


export const addCourse = expressAsyncHandler(async (req, res) => {
  const errors = validationResult(req);
  console.log(errors);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: "fail",
      data: {
        validation: errors.array()
      }
    });
  }
  
  const course = new Course(req.body);
  await course.save();
  res.status(201).json({
    status: "success",
    data: {
      course: course
    }
  });
});

export const updateCourse = expressAsyncHandler(async (req, res) => {
  const id = req.params.courseId;
  console.log('PATCH request received for ID:', id);
  console.log('Request body:', req.body);
  
  const updatedCourse = await Course.findByIdAndUpdate(
    id,
    req.body,
    { new: true, runValidators: true }
  );
  
  if (!updatedCourse) {
    return res.status(404).json({
      status: "fail",
      data: {
        courseId: "Course not found"
      }
    });
  }
  
  console.log('Updated course:', updatedCourse);
  res.status(200).json({
    status: "success",
    data: {
      course: updatedCourse
    }
  });
});

export const deleteCourse = expressAsyncHandler(async (req, res) => {
  const id = req.params.courseId;
  const deletedCourse = await Course.findByIdAndDelete(id);
  
  if (!deletedCourse) {
    return res.status(404).json({
      status: "fail",
      data: {
        courseId: "Course not found"
      }
    });
  }
  
  res.status(200).json({
    status: "success",
    data: {
      course: deletedCourse
    }
  });
});
