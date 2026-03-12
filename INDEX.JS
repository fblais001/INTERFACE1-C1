/*    =========================================
COMPTE GITHUB :    FBLAIS001  
FRANCOIS BLAIS
E8530714
COHORTE HIVER 2025 -  12 MARS 2026
DEVOIR COURS 1
=========================================== */

// Demander à l'utilisateur de saisir un mot de passe
const password = prompt("Veuillez entrer un mot de passe :"); 

// Vérifier si le mot de passe est valide
if (password !== null && password.length >= 12 && (password.includes("!") || password.includes("?"))) 
{  
        alert("Le mot de passe est valide."); 
} 

else 

{ 
       alert("Le mot de passe n'est pas valide. 12 caractères MIN et inclure au moins un point d'exclamation ou d'interrogation."); 
}


/*   =========================================
                             FIN CODE
=========================================== */