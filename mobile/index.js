/**
 * StepEasy Mobile App - Entry Point
 * App Mobile StepEasy - Ponto de Entrada
 * 
 * This is the main entry point for the React Native application.
 * Este é o ponto de entrada principal para a aplicação React Native.
 */

import {AppRegistry} from 'react-native';
import App from './src/App';
import {name as appName} from './app.json';

AppRegistry.registerComponent(appName, () => App);
