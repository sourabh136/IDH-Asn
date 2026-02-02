"use client";

import { useRouter } from "next/navigation";
import { MdLockOutline } from "react-icons/md";
import { useState, ChangeEvent } from "react";
import { LoginFormData } from "@/types";



export default function LoginPage() {
    const router = useRouter();
    const [data, setData] = useState<LoginFormData>({
        email: "",
        password: ""
    });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

    const validateField = (name: keyof LoginFormData, value: string): string => {
        switch (name) {
            case "email":
                if (!value) return "Email is required";
                if (!/^\S+@\S+\.\S+$/.test(value)) return "Email is invalid";
                break;
            case "password":
                if (!value) return "Password is required";
                if (value.length < 8) return "Password must be at least 8 characters";
                break;
        }
        return "";
    };

    const validate = (): boolean => {
        const newErrors: { [key: string]: string } = {};

        (Object.keys(data) as Array<keyof LoginFormData>).forEach((field) => {
            const error = validateField(field, data[field]);
            if (error) newErrors[field] = error;
        });

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setData(prev => ({
            ...prev,
            [name]: value
        }));

        setTouched(prev => ({
            ...prev,
            [name]: true
        }));

        if (touched[name]) {
            const error = validateField(name as keyof LoginFormData, value);
            setErrors(prev => ({
                ...prev,
                [name]: error
            }));
        }
    };

    const handleBlur = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setTouched(prev => ({
            ...prev,
            [name]: true
        }));

        const error = validateField(name as keyof LoginFormData, value);
        setErrors(prev => ({
            ...prev,
            [name]: error
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setTouched({
            email: true,
            password: true
        });

        if (validate()) {
            console.log("Login data:", data);
            router.push("/");
        }
    };


    return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
            <div className="p-4">
                <div className="d-flex justify-content-center mb-3">
                    <div
                        className="bg-1c1463 rounded-circle d-flex justify-content-center align-items-center"
                        style={{
                            width: 60,
                            height: 60,
                        }}
                    >
                        <MdLockOutline size={28} color="white" />
                    </div>
                </div>

                <h5 className="text-center mb-4" style={{ fontWeight: 400, fontSize: '20px' }}>
                    Sign in
                </h5>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <input
                            type="email"
                            name="email"
                            className={`form-control custom-input ${touched.email && errors.email ? 'is-invalid' : ''} ${touched.email && !errors.email && data.email ? 'is-valid' : ''}`}
                            value={data.email}
                            placeholder="Email Address *"
                            onChange={handleChange}
                            onBlur={handleBlur}
                        />
                        {touched.email && errors.email && (
                            <div className="invalid-feedback d-block">
                                {errors.email}
                            </div>
                        )}
                    </div>
                    <div className="mb-4">
                        <input
                            type="password"
                            name="password"
                            className={`form-control custom-input ${touched.password && errors.password ? 'is-invalid' : ''} ${touched.password && !errors.password && data.password ? 'is-valid' : ''}`}
                            value={data.password}
                            placeholder="Password *"
                            onChange={handleChange}
                            onBlur={handleBlur}
                        />
                        {touched.password && errors.password && (
                            <div className="invalid-feedback d-block">
                                {errors.password}
                            </div>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="primary-button mb-3"
                    >
                        Sign In
                    </button>

                    <div className="d-flex justify-content-center gap-3 flex-wrap">
                        <a
                            href="/forgot-password"
                            className="small text-1c1463"
                        >
                            Forgot password?
                        </a>
                        <span className="text-muted small">•</span>
                        <a
                            href="/signup"
                            className="small text-1c1463"
                        >
                            Don't have an account? Sign Up
                        </a>
                    </div>
                </form>
            </div>
        </div>
    );
}