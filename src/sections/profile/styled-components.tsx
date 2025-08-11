import { Box, Dialog, styled } from "@mui/material";

export const CustomDialogueBox = styled(Dialog)(({ theme }) => ({
    ".MuiDialog-paper": {
        margin: "23px",
        width: "-webkit-fill-available",
        "::-webkit-scrollbar": {
            display: "none",
        },
        borderRadius: "12px",
        padding: "0 10px 24px ",
        [theme.breakpoints.up("lg")]: {
            padding: "0px  16px 16px",
        },
    },
}));

export const CloseIconWrapper = styled(Box)(({ }) => ({
    display: "flex",
    justifyContent: "end",
    padding: "12px 16px 12px 16px",
}));