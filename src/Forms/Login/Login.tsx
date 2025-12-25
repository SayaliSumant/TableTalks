import styles from "./Login.module.scss";
import Button from "../../components/Button/Button";
import Input from "../../components/Input/Input";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema, type LoginSchema } from "./Login.types";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import { toast } from "react-toastify";
import { useState } from "react";
import Loader from "../../components/Loader/Loader";
import { Link, useNavigate } from "react-router";
import { auth } from "../../services/Auth.service";

const Login = () => {

    const navigate = useNavigate();

    const [loader, setLoader] = useState(false);

    const {register, reset, formState: {errors}, handleSubmit} = useForm({
        resolver: zodResolver(schema)
    });

    const onSubmit:SubmitHandler<LoginSchema> = async(data) => {
        try {
            setLoader(true);
            const response = await auth.loginUser(data);
            if(response) {
                setLoader(false);
                toast.success('Login successful');
                reset();
                navigate('/');
            } else {
                toast.error('An error ocurred');
            }
        } catch (e) {
            console.log(e);
        }
    }

    return (
        <>
            <div className={styles.FormContainer}>
                <h2>Login</h2>
                <form className={styles.LoginForm} onSubmit={handleSubmit(onSubmit)}>
                    <div>
                        <Input type="text" {...register('email')} placeholder="Email ID" />
                        {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
                    </div>
                    <div>
                        <Input type="password" {...register('password')} placeholder="password" />
                        {errors.password && <ErrorMessage>{errors.password.message}</ErrorMessage>}
                    </div>
                    <div>
                        <Link to={'/'}><Button>Cancel</Button></Link>
                        <Button>Login</Button>
                        <p>Don't have an account? <Link to={'/sign-up'}><span className={styles.Span}>Sign up</span></Link></p>
                    </div>
                </form>
            </div>
            {loader && <Loader text="Logging in...."/>}
        </>
    )
}
export default Login;