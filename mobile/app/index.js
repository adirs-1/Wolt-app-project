import { Redirect } from 'expo-router';

/**
 * @description The initial entry point of the application (Route: "/").
 * It immediately redirects the user to the login screen.
 * The layout component (_layout.js) will intercept this if the user is already logged in.
 */
export default function Index() {
    return <Redirect href="/login" />;
}