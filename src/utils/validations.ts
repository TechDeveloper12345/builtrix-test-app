import * as Yup from "yup";
export const updatePassword = Yup.object().shape({
  currentpassword: Yup.string().required("Current password is required"),
  newPassword: Yup.string()
    .required("New password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/\d/, "Password must contain at least one number")
    .matches(
      /[@$!%*?&#]/,
      "Password must contain at least one special character"
    ),
  confirmNewPassword: Yup.string()
    .required("Please confirm your new password")
    .oneOf([Yup.ref("newPassword")], "Passwords must match"),
});

export const addCategorySchema = Yup.object({
  title: Yup.string().required("Category is required"),
  image: Yup.mixed().required("Image is required"),
});

export const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&.])[a-zA-Z0-9!@#$%^&.]{8,20}$/;

export const passwordValidationSchema = Yup.object().shape({
  currentPassword: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(
      PASSWORD_REGEX,
      "Password must contain at least 8 characters, one uppercase letter, one special character, and one number"
    )
    .trim(),
  newPassword: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(
      PASSWORD_REGEX,
      "Password must contain at least 8 characters, one uppercase letter, one special character, and one number"
    )
    .trim(),
  confirmPassword: Yup.string()
    .required("Please confirm your new password.")
    //@ts-ignore
    .oneOf([Yup.ref("newPassword"), null], "Passwords must match."),
});
