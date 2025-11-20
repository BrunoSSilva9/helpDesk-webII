import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import logoImg from "./assets/Logo_IconDark.png";
import textImg from "./assets/Text.png";
import bgFundo from "./assets/fundo.png";

type FormData = {
  name: string;
  email: string;
  pass: string;
};

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert("Cadastro realizado com sucesso!");
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-blue-900">
        <img
          src={bgFundo}
          alt="Fundo HelpDesk"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="z-10 relative text-white text-4xl font-bold p-10 text-center"></div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 p-8">
        <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-sm">
          <div className="flex flex-col items-center mb-8">
            <div className="flex items-center justify-center gap-3">
              <img
                src={logoImg}
                alt="Logo HelpDesk"
                className="w-10 h-10 object-contain"
              />

              <img
                src={textImg}
                alt="HelpDesk"
                className="h-8 object-contain mt-1"
              />
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800">Crie sua conta</h2>
            <p className="text-gray-500 text-sm">
              Informe seu nome, e-mail e senha
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">
                Nome
              </label>
              <input
                type="text"
                placeholder="Digite o nome completo"
                {...register("name", { required: "Nome é obrigatório" })}
                className="w-full border-b border-gray-300 p-2 focus:outline-none focus:border-blue-900 transition-colors"
              />
              {errors.name && (
                <span className="text-red-500 text-xs">
                  {errors.name.message}
                </span>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">
                E-mail
              </label>
              <input
                type="email"
                placeholder="exemplo@mail.com"
                {...register("email", { required: "E-mail é obrigatório" })}
                className="w-full border-b border-gray-300 p-2 focus:outline-none focus:border-blue-900 transition-colors"
              />
              {errors.email && (
                <span className="text-red-500 text-xs">
                  {errors.email.message}
                </span>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">
                Senha
              </label>
              <input
                type="password"
                placeholder="Digite sua senha"
                {...register("pass", {
                  required: "Senha é obrigatória",
                  minLength: { value: 6, message: "Mínimo de 6 dígitos" },
                })}
                className="w-full border-b border-gray-300 p-2 focus:outline-none focus:border-blue-900 transition-colors"
              />
              <span className="text-xs text-gray-400 block mt-1">
                Mínimo de 6 dígitos
              </span>
              {errors.pass && (
                <span className="text-red-500 text-xs">
                  {errors.pass.message}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gray-900 text-white py-3 rounded hover:bg-black transition-colors font-medium mt-6"
            >
              Cadastrar
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100">
            <p className="text-sm text-gray-600 mb-3 font-bold">
              Já tem uma conta?
            </p>
            <Link to="/">
              <button className="w-full bg-gray-100 text-gray-700 py-3 rounded hover:bg-gray-200 transition-colors font-medium">
                Acessar conta
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
