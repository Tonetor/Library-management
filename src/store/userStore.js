import { create } from "zustand";
import Cookies from 'js-cookie';
import api from "../utils/api";


export const useUserStore = create((set) => ({
    user: null,
    isAuthenticated: false,
    error: null,
    loading: false,

    login: async ({ email, password }) => {
        try {
            set({ loading: true, error: null, isAuthenticated: false, user: null });
            const response = await api.post("/auth/login", { email, password })
            if (response.status === 201) {
                set({
                    user: response.data.user,
                    isAuthenticated: true,
                    loading: false,
                    error: null
                });
                localStorage.setItem("token", response.data.access_token);
                const userData = { id: 1, email: email, token: response.data.access_token };
                Cookies.set('user', JSON.stringify(userData));
                return { success: true }
            }
            else {
                set({
                    error: "Login22s failed. Please check your credentials.",
                    loading: false,
                    isAuthenticated: false,
                    user: null
                });
                return { success: false }
            }
        } catch (error) {
            // console.error("Login error:", error?.response);
            set({
                error: error.response?.data?.message || "An error occurred during login.",
                loading: false,
                isAuthenticated: false,
                user: null
            });
            return { success: false }
        }
    },
   
    logout: () => {
        set({ user: null, isAuthenticated: false })
        localStorage.removeItem("token")
    },


    staffRegistration: async ({ username, email, password, role }) => {
        try {
            set({ loading: true, error: null, isAuthenticated: false, user: null })
            const response = await api.post("/staff", { username, email, password, role })
            console.log("Response:", response);
            if (response.status === 201) {
                set({ loading: false, error: null, isAuthenticated: true, user: response.data })
                localStorage.setItem("token", response.data.access_token)
                return { success: true }
            }
            else {
                set({
                    loading: false,
                    error: "Login failed. Please check your credentials.",
                    isAuthenticated: false,
                    user: null
                })
                return { success: false }
            }

        } catch (error) {
            console.error("Registration error:", error?.response);
            set({
                loading: false,
                error: "An error occurred during signup.",
                isAuthenticated: false,
                user: null
            })
            return { success: false }
        }
    },

    geren: async ({ name }) => {
        try {
            set({ loading: true, error: null, isAuthenticated: false, user: null });
            const response = await api.post("/genres", { name });
            console.log("Response:", response);
            if (response.status === 201) {
                return { success: true }
            }
        }
        catch (error) {
            console.error("Geren error:", error?.response);
        }
    },

    members: async ({ name, email, phone, join_date }) => {
    try {
        set({ loading: true, error: null});
        const response = await api.post("/members", { name, email, phone, join_date });
        console.log("Response:", response);
        
        if (response.status === 201) {
            // Optionally handle the created member data if needed
            return { success: true, data: response.data }; // Include additional data if necessary
        }
    } catch (error) {
        console.error("Geren error:", error?.response);
        set({ loading: false, error: error?.response?.data || "Failed to create member." });
        return { success: false, error: error?.response?.data || "An error occurred." }; // Return error structure
    } finally {
        set({ loading: false }); // Ensure loading is set to false after the request completes
    }
},

    gerens: async () => {
    try {
        set({ loading: true, error: null });
        const response = await api.get("/genres");

        if (response.status === 200) {
            set({ genresList: response.data, loading: false, error: null });
            return { success: true };
        } else {
            set({ loading: false, error: "Failed to fetch genres." });
            return { success: false };
        }
    } catch (error) {
        console.error("Fetch error:", error); // Log the error for debugging
        set({ loading: false, error: "An error occurred while fetching genres." });
        return { success: false };
    }
},


    bookPost: async ({ title, author, available_copies, genre_id, published_year }) => {
    try {
        set({ loading: true, error: null });

        // Log the data being sent
      //  console.log("Data being sent to API:", { title, author, available_copies, genre_id, published_year });

        const response = await api.post("/books", {
            title,
            author,
            available_copies: Number(available_copies),
            genre_id: Number(genre_id),
            published_year: Number(published_year),
        });

        if (response.status === 201) {
            set({ loading: false, error: null });
            return { success: true, book: response.data };
        } else {
            console.error("Unexpected status code:", response.status);
            set({
                loading: false,
                error: "Failed to create the book. Please check your input.",
            });
            return { success: false };
        }
    } catch (error) {
        console.error("Error creating book:", error.response ? error.response.data : error.message);
        set({
            loading: false,
            error: "An error occurred while creating the book.",
        });
        return { success: false };
    }
},


    borrowPost: async ({ book_id, member_id, due_date }) => {
    try {
        set({ loading: true, error: null });

        // Log the data being sent
      //  console.log("Data being sent to API:", { title, author, available_copies, genre_id, published_year });
            console.log("Data being sent to API:", { book_id, member_id, due_date });

        // Validate input
        
        const response = await api.post("/borrow-records/borrow", {
            book_id: Number(book_id),
            member_id: Number(member_id),
            due_date: due_date,
        });

        if (response.status === 201) {
            set({ loading: false, error: null });
            return { success: true, book: response.data };
        } else {
            console.error("Unexpected status code:", response.status);
            set({
                loading: false,
                error: "Failed to create the book. Please check your input.",
            });
            return { success: false };
        }
    } catch (error) {
        console.error("Error creating book:", error.response ? error.response.data : error.message);
        set({
            loading: false,
            error: "An error occurred while creating the book.",
        });
        return { success: false };
    }
},




   
    users: async () => {
        try {
            set({ loading: true, error: null });
            const response = await api.get("/auth/users");
            if (response.status === 200) {
                set({ usersList: response.data.users, loading: false, error: null });
                return { success: true }
            } else {
                set({ loading: false, error: "Failed to fetch users." });
                return { success: false }
            }
        } catch (error) {
            set({ loading: false, error: "An error occurred while fetching users." });
            return { success: false }
        }
    },



    books: async () => {
        try {
            set({ loading: true, error: null });
            const response = await api.get("/books");
            if (response.status === 200) {
                set({ booksList: response.data.books, loading: false, error: null });
                return { success: true }
            } else {
                set({ loading: false, error: "Failed to fetch books." });
                return { success: false }
            }
        } catch (error) {
            set({ loading: false, error: "An error occurred while fetching books." });
            return { success: false }
        }
    }
}));