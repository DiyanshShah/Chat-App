import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast, { useToasterStore } from "react-hot-toast";

export const useAuthStore = create((set) => ({
    authUser: null,
    isSigningUp: false,
    isLoggingIn: false,
    isUpdatingProfile: false,
    isCheckingAuth: true,


    checkAuth: async() => {
        try {
            const res = await axiosInstance.get('/auth/check')
            set({authUser: res.data})
        } catch (error) {
            console.log("Error In checkAuth: ",error)
            set({authUser: null})
        }finally{
            set({isCheckingAuth: false})
        }
    },

    signUp: async(data) => {
        set({isSigningUp: true});
        
        try {
            const response = await axiosInstance.post('/auth/signup', data)
            set({authUser: response.data})
            toast.success("You're officially a Reta*d now")
        } catch (error) {
            toast.error(error.response.data.message) 
        }finally{
            set({isSigningUp: false})
        }
    },

    logout: async(data) => {
        try{
            await axiosInstance.post('/auth/logout')
            set({authUser: null})
            toast.success("You're Logged out now")
        }catch(error){
            toast.error(error.response.data.message)
        }
    },

    login: async(data) => {
        set({isLoggingIn: true});
        try {
            const response = await axiosInstance.post('/auth/login', data)
            set({authUser: response.data})
            toast.success("You can be Reta*d now")
        } catch (error) {
            toast.error(error.response.data.message)
        }finally{
            set({isLoggingIn: false})
        }
    },

    updateProfile: async(data) => {
        
    }

    

}))