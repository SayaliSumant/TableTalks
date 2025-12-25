import styles from "./ChangePassword.module.scss";
import Button from "../../components/Button/Button";
import Input from "../../components/Input/Input";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema, type ChangePasswordSchema } from "./ChangePassword.types";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import { toast } from "react-toastify";
import Loader from "../../components/Loader/Loader";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { auth } from "../../services/Auth.service";

const ChangePassword = () => {

    const [loader, setLoader] = useState(false);

    const navigate = useNavigate();

    const {register, reset, formState: {errors}, handleSubmit} = useForm({
        resolver: zodResolver(schema)
    });

    const onSubmit:SubmitHandler<ChangePasswordSchema> = async(data) => {
        try {
            setLoader(true);

            const response = await auth.changePassword(data);
            if(response.data) {
                console.log(response)
                toast.success(response.data);
                reset();
            } else {
                toast.error(response.error);
            }
            navigate('/');
        } catch (e) {
            console.log(e);
        }
    }

    return (
        <>
        <div className={styles.FormContainer}>
            <h2>Change Password</h2>
            <form className={styles.ChangePasswordForm} onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <Input type="password" {...register('old_password')} placeholder="Old Password" />
                    {errors.old_password && <ErrorMessage>{errors.old_password.message}</ErrorMessage>}
                </div>
                <div>
                    <Input type="password" {...register('new_password')} placeholder="New Password" />
                    {errors.new_password && <ErrorMessage>{errors.new_password.message}</ErrorMessage>}
                </div>
                <div>
                    <Link to={'/'}><Button>Cancel</Button></Link>
                    <Button>Change Password</Button>
                </div>
            </form>
        </div>
        {loader && <Loader text="Changing Passwords...."/>}
        </>
    )
}
export default ChangePassword;