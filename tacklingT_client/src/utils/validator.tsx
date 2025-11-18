export function emailValidator(value: string): any  {
    if (!value) {
        return "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(value)) {
        return "Invalid email address";
    }
}

export function passwordValidator(value: string): any {
    if (!value) {
      return  "Password is required";
    } else if (value.length < 4) {
     return "Password must be at least 4 characters";
    }
}

export function mobileNoValidator(value: string): any {
    if (!value) {
      return  "Phone number is required";
    } else if (!/^\d{10}$/.test(value)) {
     return "Enter a valid 10-digit number";
    }
}