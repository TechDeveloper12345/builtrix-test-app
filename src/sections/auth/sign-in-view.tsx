import { useState } from 'react';
import { useRouter } from 'src/routes/hooks';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { adminLogin } from 'src/service/apiService';
import { useAuthStore } from 'src/redux/feature/authSlice';
import { toast } from 'react-toastify';
import { handleApiError } from 'src/utils/helperFunction';
import { PASSWORD_REGEX } from 'src/utils/validations';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import TextField from '@mui/material/TextField';

import Typography from '@mui/material/Typography';

import Button from '@mui/lab/LoadingButton';

export function SignInView() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const { updateAdminLoginInfo } = useAuthStore()

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email('Invalid email address')
        .required('Email is required').trim(),
      password: Yup.string()
        .required("Password is required")
        .min(8, "Password must be at least 8 characters")
        .matches(
          PASSWORD_REGEX, "Password must contain at least 8 characters, one uppercase letter, one special character, and one number"
        )
        .trim(),
    }),

    onSubmit: async (values) => {
      setLoading(true);
      try {
        const { data, status } = await adminLogin(values);
        if (status===201) {
          const result = { ...data.user, token: data.access_token.access_token, };

          updateAdminLoginInfo(result);
          toast.success(data.message || "Login successful!");
          router.push("/home");
        } else {
          toast.error(data?.message || "An unexpected error occurred.");
        }
      } catch (error) {
        handleApiError(error, router);
      } finally {
        setLoading(false);
      }
    },
  });

  const renderForm = (
    <Box component="form" display="flex" flexDirection="column" alignItems="flex-end" onSubmit={formik.handleSubmit} noValidate>
      <TextField
        fullWidth
        name="email"
        label="Email address"
        InputLabelProps={{ shrink: true }}
        value={formik.values.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.email && Boolean(formik.errors.email)}
        helperText={formik.touched.email && formik.errors.email}
        sx={{ mb: 3 }}
      />
      {/* <Link variant="body2" color="inherit" sx={{ mb: 1.5 }}>
        Forgot password?
      </Link> */}
      <TextField
        fullWidth
        name="password"
        label="Password"
        InputLabelProps={{ shrink: true }}
        type={showPassword ? 'text' : 'password'}
        value={formik.values.password}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.password && Boolean(formik.errors.password)}
        helperText={formik.touched.password && formik.errors.password}
        /* InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                  showPassword                
              </IconButton>
            </InputAdornment>
          ),
        }} */
        sx={{ mb: 3 }}
      />
      {/* <LoadingButton
        fullWidth
        size="large"
        type="submit"
        color="inherit"
        variant="contained"
        loading={loading}
      >
        Sign in
      </LoadingButton> */}
      <Button  fullWidth type='submit' variant="contained" color='primary'>Sign In</Button>
    </Box>
  );



  return (
    <>
      <Box gap={1.5} display="flex" flexDirection="column" alignItems="center" sx={{ mb: 5 }}>
        <Typography variant="h5">Sign in</Typography>
      </Box>
      {renderForm}
     {/*  {renderFooter} */}
    </>
  );
}

