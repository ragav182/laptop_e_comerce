import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerschema } from "../../components/registerschema";
import { useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate()
    function onSubmit1(data) {
        console.log(data)
        alert("success")
        navigate("/login", { state: data })
    }
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(registerschema)
    })
    return (
        <div className="bg-orange-300 text-black w-full min-h-screen flex shadow-md">
            <form onSubmit={handleSubmit(onSubmit1)} className="mx-auto mt-16 flex w-full max-w-md flex-col rounded-xl bg-blue-600 p-8 shadow-lg">
                <input type="text" required placeholder="Enter your name" name="username" {...register("name")}
                    className="bg-white rounded-lg border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-black-500 focus:ring-2 focus:ring-indigo-200">
                </input>
                <p className="mb-3 mt-1 min-h-[1.25rem] text-xs text-red-500">{errors.name?.message}</p>

                <input type="text" required placeholder="Enter your password" name="password" {...register("password")}
                    className="bg-white rounded-lg border border-zinc-500 px-4 py-3 text-sm outline-none focus:border-black-500 focus:ring-2 focus:ring-indigo-200">
                </input>
                <p className="mb-3 mt-1 min-h-[1.25rem] text-xs text-red-500">{errors.password?.message}</p>

                <input type="email" required placeholder="Enter your email" name="password" {...register("email")}
                    className="bg-white rounded-lg border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-black-500 focus:ring-2 focus:ring-indigo-200">
                </input>
                <p className="mb-3 mt-1 min-h-[1.25rem] text-xs text-red-500">{errors.email?.message}</p>

                <input type="number" required placeholder="Enter your age" name="password" {...register("age")}
                    className="bg-white rounded-lg border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-black-500 focus:ring-2 focus:ring-indigo-200">
                </input>
                <p className="mb-3 mt-1 min-h-[1.25rem] text-xs text-red-500">{errors.age?.message}</p>

                <button type="submit"
                    className="mt-2 rounded-lg bg-zinc-600 py-3 font-semibold text-white transition hover:bg-cyan-700 active:scale-95"
                >submit</button>
            </form>
        </div>
    )
}
export default Register