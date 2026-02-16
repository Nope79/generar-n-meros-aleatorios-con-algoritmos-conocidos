// multiplicador constante

#include <iostream>
#include <cstdlib>
#include <vector>
using namespace std;

int n = 0, iteraciones = 0;

bool posible(string x0, string x1);
void igualar_D_semillas(string &a, string &b);
string add_zeros(string a, string b);
string new_seed(string x0, string x1);

int main() {
    
    string x0, constante;
    cin >> x0 >> constante;
    vector <string> Randoms;

    if(posible(x0, constante)){

        cin >> iteraciones;

        igualar_D_semillas(x0, constante);
        n = x0.size(); // quiero saber de que tamaño será la nueva semilla.

        for(int i = 0; i < iteraciones; i++){

            string s1 = new_seed(x0, constante);
            //cout << s1;
            //cout << endl << endl;

            // ahora, tenemos que determinar la misma paridad en la semilla nueva y n
            if((s1.size() % 2 == 0 && n % 2 == 1) && (s1.size() % 2 == 1 && n % 2 == 0)){
                string aux_string = "0";
                aux_string += s1;
                s1 = aux_string;
            }

            string SEED = "";
            int diferencia_size = (s1.size() - n) / 2;
            
            for(int i = diferencia_size; i < n + diferencia_size; i++){
                SEED.push_back(s1[i]);
            }

            //cout << SEED << endl;
            Randoms.push_back(SEED);

            x0 = SEED;
        }
    }

    for(auto x : Randoms){
        cout << x << endl;
    }

    return 0;
}

bool posible(string x0, string x1){

    return (x0.size() > 3 && x1.size() > 3);
}

void igualar_D_semillas(string &a, string &b){
    if(a.size() > b.size()) b = add_zeros(a, b);
    else a = add_zeros(b, a);
}

string add_zeros(string a, string b){

    // a es mayor en Digitos que b

    int x = (a.size() - b.size());
    int dif = abs(x);
    string aux = "";

    for(int i = 0; i < dif; i++) aux.push_back('0');
    
    return aux + b; // a es mayor en Digitos que b
}

string new_seed(string x0, string x1){

    int a = stoi(x0), b = stoi(x1);
    int aux = a * b;
    string semilla = to_string(aux);

    if(semilla.size() < n){

        string string_aux = "";
        for(int i = 0; i < n - semilla.size(); i++){
            string_aux += '0';
        }

        string_aux += semilla;
        semilla = string_aux;
    }

    return semilla;
}