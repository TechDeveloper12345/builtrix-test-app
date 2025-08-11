import { Button, Grid, Stack, Typography, Card, Box } from "@mui/material";
import { DashboardContent } from "src/layouts/dashboard";
import { InputField, SubmitButton } from "../inputField";
import { Form, Formik } from "formik";
import { RenderImage } from "../profile-input";
import { useState } from "react";
import { useAuthStore } from "src/redux/feature/authSlice";
import { toast } from "react-toastify";
import { handleApiError } from "src/utils/helperFunction";
import { useRouter } from "src/routes/hooks";
import * as Yup from 'yup'
import { debounce } from 'lodash'

export function ProfileForm() {
    const [open, setOpen] = useState(false);
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [checkUsernameApiMessage, setCheckUsernameApiMessage] = useState("")
    const [color, setColour] = useState("")
    const router = useRouter();
    const { loginAdminInfo, updateAdminLoginInfo } = useAuthStore();
console.log(loginAdminInfo)
    const initialValues = {
        profile: null, // Placeholder for the new image
        name: loginAdminInfo.firstName,
        email: loginAdminInfo.email,
        lastName : loginAdminInfo.lastName,
    };



    const handleClickForChangePassword = () => {
        setOpen(true);
    };

   

    return (
        <DashboardContent>
            <Box display="flex" alignItems="center" mb={5}>
                <Typography variant="h4" flexGrow={1}>
                    Profile
                </Typography>
            </Box>
            <Formik
                initialValues={initialValues}
                onSubmit={() => { }}
            >
                {({ setFieldValue, setErrors, dirty, errors, handleChange }) => (
                    <Form>
                        <Grid container spacing={3}>
                            <Grid item xs={12} md={4}>
                                <Card sx={{ p: 3 }}>
                                    <Box sx={{
                                        position: "relative",
                                        padding: "8px",
                                        margin: "auto",
                                        width: "125px",
                                        height: "125px",
                                        cursor: "pointer",
                                        overflow: "hidden",
                                        borderRadius: "50%",
                                        border: '1px dashed #e0eafc',
                                        justifyContent: "center",
                                        alignItems: "center",
                                        display: "flex",
                                        "&:hover .hover-overlay": {
                                            opacity: 1,
                                        },
                                    }}>
                                        <RenderImage
                                            setImage={setImage}
                                            borderRadius={100}
                                            title={initialValues.name}
                                            width={100}
                                            name="profile"
                                            onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                                                setFieldValue("profile", event.currentTarget.files?.[0])
                                            }
                                        />
                                        {/* <Box className="hover-overlay" sx={{ opacity: 0, position: "absolute", color: "white", cursor: "pointer", top: 0, left: 0, height: "100%", width: "100%", borderRadius: "50%", bgcolor: "rgba(0, 0, 0, 0.5)", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
                                            <Icon
                                                icon="solar:camera-bold"
                                                fontSize={23}
                                            />
                                            <Typography variant="caption">Upload Photo</Typography>
                                        </Box> */}
                                    </Box>
                                    <Box sx={{ mt: 2, textAlign: "center" }}>
                                        <Typography color="text.secondary" variant="caption">Allowed *.jpeg, *.jpg, *.png, <br /> max size of 3 Mb</Typography>
                                    </Box>
                                </Card>
                            </Grid>
                            <Grid item xs={12} md={8}>
                                <Card sx={{ p: 3 }}>
                                    <Box>
                                        <Stack spacing={3}>
                                            <InputField name="name" label="Name" disabled />
                                            <InputField name="lastName" label="lastName" disabled />
                                            {checkUsernameApiMessage && !errors?.lastName &&
                                                <Typography variant="body2" color={color} fontSize={14} sx={{ mt: "0 !important" }}>
                                                    {checkUsernameApiMessage}
                                                </Typography>
                                            }
                                            <InputField name="email" label="Email" disabled />
                                        </Stack>
                                        <Stack
                                            flexDirection={{ xs: "column", sm: "row" }}
                                            justifyContent="space-between"
                                            columnGap={3}
                                            rowGap={{ xs: 3, sm: 0 }}
                                            mt={"25px !important"}
                                        >

                                        </Stack>
                                    </Box>
                                </Card>
                            </Grid>
                        </Grid>
                    </Form>
                )}
            </Formik>
        </DashboardContent>
    );
}
