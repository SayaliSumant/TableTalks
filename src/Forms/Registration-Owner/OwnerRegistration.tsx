import styles from "./OwnerRegistration.module.scss";
import Button from "../../components/Button/Button";
import Input from "../../components/Input/Input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { toast } from "react-toastify";
import { schema, type OwnerRegSchema } from "./OwnerRegistration.types";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import { Link } from "react-router";
import { User } from "../../services/User.service";

const OwnerRegister = () => {

    const {register, handleSubmit, formState: {errors}, reset} = useForm({
            resolver: zodResolver(schema)
        });
    
    const onSubmit:SubmitHandler<OwnerRegSchema> = async(data) => {
        try {
            const response = await User.registerOwner(data);
            if(response.data) {
                toast.success(response.data);
                reset();
                console.log(data);
            } else {
                toast.error(response.error);
            }
            
        } catch(e) {
            console.log(e);
        }
    }

    return (
        <div className={styles.FormContainer}>

            <h2>Owner Registration</h2>

            <form className={styles.RegisterForm} onSubmit={handleSubmit(onSubmit)}>
                <div> 
                    <Input type="text" {...register('email')} placeholder="Owner Email ID" />
                    {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
                </div>

                <div>
                    <Input type="text" {...register('name')} placeholder="Username" />
                    {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
                </div>
                
                <div>
                    <Input type="number" {...register('mobile_no')} placeholder="Mobile No" />
                    {errors.mobile_no && <ErrorMessage>{errors.mobile_no.message}</ErrorMessage>}
                </div>

                <div>
                    <Input type="password" placeholder="Password" {...register('password')} />
                    {errors.password && <ErrorMessage>{errors.password.message}</ErrorMessage>}
                </div>

                <div>
                    <Link to={'/'}><Button>Cancel</Button></Link>
                    <Button>Register</Button>
                </div>
                
            </form>
        </div>
    )
}
export default OwnerRegister;