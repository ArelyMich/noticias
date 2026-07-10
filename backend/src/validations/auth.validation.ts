export function validateRegister(
    email: string,
    password: string
) {

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {

        throw new Error("Correo electrónico inválido");

    }

    if (password.length < 6) {

        throw new Error(
            "La contraseña debe tener mínimo 6 caracteres"
        );

    }

}