@echo off
title Deploiement du Portfolio sur GitHub
color 0A
cls
echo =======================================================================
echo               DEPLOIEMENT DU PORTFOLIO SUR GITHUB
echo =======================================================================
echo.
echo Ce script va initialiser un depot Git local, ajouter vos fichiers,
echo faire un premier commit et envoyer le tout vers votre depot GitHub.
echo.
echo PREREQUIS : 
echo 1. Vous devez avoir installe Git (https://git-scm.com).
echo 2. Vous devez avoir cree un depot VIDE sur GitHub.
echo.
echo =======================================================================
echo.

:prompt_url
set /p repo_url="Entrez l'URL HTTPS de votre depot GitHub (ex: https://github.com/georges-roland/portfolio.git) : "

if "%repo_url%"=="" (
    echo.
    echo [ERREUR] L'URL ne peut pas etre vide. Veuillez reessayer.
    echo.
    goto prompt_url
)

echo.
echo -----------------------------------------------------------------------
echo [1/5] Initialisation du depot Git local...
git init
if %errorlevel% neq 0 (
    echo [ERREUR] Impossible d'initialiser Git. Verifiez que Git est bien installe.
    goto end
)

echo.
echo [2/5] Ajout de tous les fichiers au depot...
git add .

echo.
echo [3/5] Creation du commit initial...
git commit -m "Initial commit - Portfolio Georges Roland"
if %errorlevel% neq 0 (
    echo.
    echo [NOTE] Il est possible que vos identifiants Git ne soient pas configures.
    echo Tentative de configuration automatique temporaire pour ce commit...
    git config --global user.name "Epole Ewane Georges Roland"
    git config --global user.email "epolegeorgesroland@gmail.com"
    git commit -m "Initial commit - Portfolio Georges Roland"
)

echo.
echo [4/5] Configuration de la branche par defaut a 'main'...
git branch -M main

echo.
echo [5/5] Connexion au depot distant et telechargement des fichiers...
git remote remove origin >nul 2>&1
git remote add origin %repo_url%
echo Envoi en cours vers GitHub (cette etape peut vous demander de vous connecter)...
git push -u origin main

if %errorlevel% eq 0 (
    echo.
    echo =======================================================================
    echo [SUCCES] Votre portfolio est desormais en ligne sur GitHub !
    echo URL : %repo_url:.git=%
    echo =======================================================================
) else (
    echo.
    echo [ERREUR] L'envoi a echoue. Verifiez votre connexion ou l'URL du depot.
)

:end
echo.
echo Appuyez sur une touche pour quitter...
pause >nul
exit
