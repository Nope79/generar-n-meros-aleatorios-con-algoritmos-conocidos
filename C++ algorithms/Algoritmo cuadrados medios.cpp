// cuadrados medios

#include <iostream>
#include <cstdlib>
#include <vector>
using namespace std;

int n = 0, iteraciones = 0;

string new_seed(string x0);

int main() {
    
    string x0;
    cin >> x0;
    vector <string> Randoms;

    if(x0.size() > 3){

        cin >> iteraciones;

        n = x0.size(); // quiero saber de que tamaño será la nueva semilla.

        for(int i = 0; i < iteraciones; i++){

            string s1 = new_seed(x0);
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

string new_seed(string x0){

    int a = stoi(x0);
    int aux = a * a;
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