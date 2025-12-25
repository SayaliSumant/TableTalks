import { Link, useNavigate } from "react-router";
import styles from "./UserRegister.module.scss";
import Button from "../../components/Button/Button";
import Input from "../../components/Input/Input";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema, type RegisterSchema } from "./UserRegister.types";
import { toast } from "react-toastify";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import { useState } from "react";
import Loader from "../../components/Loader/Loader";
import { User } from "../../services/User.service";

const UserRegister = () => {

    const [loader, setLoader] = useState(false);

    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        resolver: zodResolver(schema)
    });

    const onSubmit: SubmitHandler<RegisterSchema> = async (data) => {
        try {
            setLoader(true);
            const response = await User.registerUser(data);
            if (response.data) {
                toast.success(response.data);
                reset();
                navigate('/login');
            } else {
                toast.error(response.error);
            }
        } catch (e) {
            console.log(e);
        }
    }

    return (
        <>
            <div className={styles.FormContainer}>

                <h2>Register</h2>

                <form className={styles.RegisterForm} onSubmit={handleSubmit(onSubmit)}>
                    <div>
                        <Input type="text" {...register('email')} placeholder="Email ID" />
                        {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
                    </div>

                    <div>
                        <Input type="text" {...register('name')} placeholder="Username" />
                        {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
                    </div>

                    <div>
                        <Input type="number" {...register('mobile_no')} placeholder="Mobile Number" />
                        {errors.mobile_no && <ErrorMessage>{errors.mobile_no.message}</ErrorMessage>}
                    </div>

                    <div>
                        <Input type="password" {...register('password')} placeholder="password" />
                        {errors.password && <ErrorMessage>{errors.password.message}</ErrorMessage>}
                    </div>

                    <div>
                        <Link to={'/'}><Button>Cancel</Button></Link>
                        <Button>Register</Button>
                        <p>Already have an account? <Link to={'/login'}><span className={styles.Span}>Sign in</span></Link></p>
                    </div>
                    {loader && <Loader text="Registering User...." />}
                </form>
            </div>
        </>
    )
}
export default UserRegister;