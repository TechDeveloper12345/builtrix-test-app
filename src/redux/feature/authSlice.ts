import { createSlice } from "@reduxjs/toolkit";
import { useSelector, useDispatch } from "react-redux";

let initialState = {
    loginAdminInfo: {},
    isAdminLoggedin: false,
};
export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        updateAdminLoginInfo: (state, action) => {
            console.log(action)
            state.loginAdminInfo = action.payload;
            state.isAdminLoggedin = true;
        },
        removeAdminLoginInfo(state) {
            state.loginAdminInfo = {};
            state.isAdminLoggedin = false;
        },
    },
});

export function useAuthStore() {
    const loginAdminInfo = useSelector((state: any) => state.auth.loginAdminInfo);
    const isAdminLoggedin = useSelector((state: any) => state.auth.isAdminLoggedin);
    const dispatch = useDispatch();
    return {
        loginAdminInfo,
        isAdminLoggedin,
        updateAdminLoginInfo: (payload: any) => dispatch(updateAdminLoginInfo(payload)),
        removeAdminLoginInfo: () => dispatch(removeAdminLoginInfo()),
    };
}

export const {
    updateAdminLoginInfo,
    removeAdminLoginInfo,
} = authSlice.actions;

export default authSlice.reducer;
