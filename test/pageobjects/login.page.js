export class LoginPage {
    get loginButton() {
        return 'android=new UiSelector().text("LOGIN")'
    }
    get productsTitle() {
        return 'android=new UiSelector().text("PRODUCTS")'
    }
    get usernameInput() {
        // Karena input berupa EditText, kita ambil menggunakan tag class-nya
        return 'android.widget.EditText'
    }
}
export default new LoginPage()