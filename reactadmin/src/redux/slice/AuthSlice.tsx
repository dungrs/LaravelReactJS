import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import{ User } from "@/types/User";

export interface AuthState {
    isAuthenticated: boolean,
    user: User | null
}

const initialState: AuthState = {
    isAuthenticated: false,
    user: null
}

export const toastSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setAuthLogin: (state, action: PayloadAction<User>) => {
            state.isAuthenticated = true
            state.user = action.payload
        },
        setAuthLogout: (state) => {
            state.isAuthenticated = false;
            state.user = null;
        }
    },  
});

// Action creators are generated for each case reducer function
export const { setAuthLogin, setAuthLogout } = toastSlice.actions;

export default toastSlice.reducer;
