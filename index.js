function signup(event){
    event.preventDefault();

    var form=document.forms.register;    // the register get from the name propperty of form tag

    var user={
        username:form.elements.username.value,
        password:form.elements.password.value,
        email:form.elements.email.value,
        phone:form.elements.phone.value
    }
    console.log(user)

}