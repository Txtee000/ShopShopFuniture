
type RegisterData = {
  firstname: string;
  lastname: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string
};
type LoginData = {
  email: string;
  password: string;
};

// register user 

export async function registerAccount({
    firstname,
    lastname,
    username,
    email,
    password,
    confirmPassword,
    phone
} : RegisterData) {
    const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            firstname,
            lastname,
            username,
            email,
            password,
            confirmPassword,
            phone
        }),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Registration failed");
    }

    const data = await response.json();
    const user = data.user;
    if (!user) {
        throw new Error("User not found after registration");
    }
    return user;
}

// login user with email and password

export async function loginAccount({ email, password }: LoginData) {
    const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Login failed");
    }

    const data = await response.json();
    const user = data.user;
    if (!user) {
        throw new Error("User not found after login");
    }

    return user;
}

// logged in user

export async function getAccount() {
    const response = await fetch("/api/auth/me", {
        method: "GET",
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to fetch account data");
    }

    const data = await response.json();
    const account = data.account; // 
    if (!account) {
        return null; // No user is logged in
    }
    return account;
}


export async function signOut() {
    const response = await fetch("/api/auth/me", {
        method: "POST",
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Sign out failed");
    }

    return;
}