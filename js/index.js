$(document).ready(function () {
    $("#registerForm").on("submit", function (event) {
        event.preventDefault();

        const registerEmail = $("#registerEmail").val();
        const registerPassword = $("#registerPassword").val();
        const registerRut = $("#registerRut").val();
        const registerName = $("#registerName").val();

        const userData = {
            email: registerEmail,
            password: registerPassword,
            rut: registerRut,
            name: registerName,
        };

        const users = getUsers();
        users.push(userData);
        localStorage.setItem("users", JSON.stringify(users));

        this.reset();
        renderUserTable();
    });

    $("#loginForm").on("submit", function (event) {
        event.preventDefault();

        const loginEmail = $("#loginEmail").val();
        const loginPassword = $("#loginPassword").val();

        const users = getUsers();
        const user = users.find(
            (item) => item.email === loginEmail && item.password === loginPassword
        );

        if (user) {
            alert(`Bienvenido, ${user.name}!`);
            window.location.href = 'menu.html'

        } else {
            alert("Credenciales incorrectas. Por favor, intenta de nuevo.");
        }

        this.reset();
    });

    function getUsers() {
        const users = JSON.parse(localStorage.getItem("users"));
        if (users === null) {
            return [];
        }

        return users;
    }

    function renderUserTable() {
        const users = getUsers();
        const tbody = $("#tableUsers");
        tbody.empty();

        users.forEach((user) => {
            const row = `<tr>
                    <td>${user.name}</td>
                    <td>${user.rut}</td>
                    <td>${user.email}</td>
                  </tr>`;
            tbody.append(row);
        });
    }

    renderUserTable();
});

