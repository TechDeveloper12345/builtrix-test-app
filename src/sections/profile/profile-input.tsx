import { Avatar, Box, BoxProps, Typography } from "@mui/material"
import { VisuallyHiddenInput } from "./inputField"
import { useField, useFormikContext } from "formik";
import { IMG_BASEURL } from "src/utils/constant";
import { useAuthStore } from "src/redux/feature/authSlice";
import { Icon } from "@iconify/react";

type RenderImageProps = BoxProps & {
    width: number,
    borderRadius: number,
    title: string,
    name: string
    setImage: any
}

export function RenderImage({ width, borderRadius, title, name, setImage }: RenderImageProps) {
    const [field, meta] = useField(name);
    const { setFieldValue } = useFormikContext();
    const { loginAdminInfo } = useAuthStore();

    const handleChange = (event: any) => {
        const file = event.target.files?.[0];
        if (file) {
            setImage(file);
            const reader = new FileReader();
            reader.onload = () => {
                setFieldValue(name, reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <Box
            sx={{
                position: 'relative',
                width,
                height: 'auto',
                borderRadius,
                overflow: 'hidden',
                display: 'inline-block',
            }}
        >
            <Avatar src={field.value || `${IMG_BASEURL}/${loginAdminInfo.profilePic}`} alt={title} sx={{ width: 100, height: 100 }}>
              {/*   {title.charAt(0).toUpperCase()} */}
            </Avatar>
            <VisuallyHiddenInput
                type="file"
                name={name}
                onChange={handleChange}
            />
            <Box className="hover-overlay" sx={{ opacity: 0, position: "absolute", color: "white", cursor: "pointer", top: 0, left: 0, height: "100%", width: "100%", borderRadius: "50%", bgcolor: "rgba(0, 0, 0, 0.5)", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
                <Icon
                    icon="solar:camera-bold"
                    fontSize={23}
                />
                <Typography variant="caption">Upload Photo</Typography>
            </Box>
        </Box>
    )
}