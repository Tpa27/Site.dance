// Adicione este arquivo ao seu projeto e inclua <script src="danca.js"></script> antes do </body> no HTML

// Troca a cor do título ao passar o mouse
document.addEventListener('DOMContentLoaded', function () {
    const titulo = document.querySelector('h1');
    let lead = document.querySelector('p.lead');
    if (titulo) {
        titulo.addEventListener('mouseenter', () => {
            titulo.style.color = '#ff4081';
            titulo.style.transition = 'color 0.3s';
        });
        titulo.addEventListener('mouseleave', () => {
            titulo.style.color = '#b83280';
        });
    }

    // Efeito de destaque nos cards ao passar o mouse
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.boxShadow = '0 6px 24px rgba(184,50,128,0.15)';
            card.style.transform = 'scale(1.03)';
            card.style.transition = 'all 0.3s';
        });
        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = '0 2px 8px rgba(60,60,60,0.07)';
            card.style.transform = 'scale(1)';
        });
    });

    // Botão para alternar tema claro/escuro
    const btnTema = document.createElement('button');
    btnTema.textContent = 'Alternar Tema';
    btnTema.className = 'btn btn-outline-secondary mb-4';
    btnTema.style.position = 'fixed';
    btnTema.style.top = '20px';
    btnTema.style.right = '20px';
    btnTema.style.zIndex = '1000';
    document.body.appendChild(btnTema);

    // Imagens de fundo relacionadas à dança
    const bgDanca = "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80') no-repeat center center fixed";
    const bgDancaEscuro = "url('https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=1200&q=80') no-repeat center center fixed";

    let escuro = false;
    btnTema.addEventListener('click', () => {
        escuro = !escuro;
        document.body.style.background = escuro
            ? bgDancaEscuro
            : bgDanca;
        document.body.style.backgroundSize = "cover";
        document.querySelector('.bg-overlay').style.background = escuro
            ? "rgba(34,34,34,0.96)"
            : "rgba(255,255,255,0.93)";
        document.querySelectorAll('.container.bg-white').forEach(c => {
            c.style.background = escuro ? "#232526" : "#fff";
            c.style.color = escuro ? "#fff" : "#212529";
        });
        document.querySelectorAll('.card').forEach(card => {
            card.style.background = escuro ? "#333" : "#fff";
            card.style.color = escuro ? "#fff" : "#212529";
        });
        document.querySelectorAll('.fonte-externa').forEach(f => {
            f.style.color = escuro ? "#ccc" : "#555";
        });

        // Troca o texto do <p class="lead"> para <h1> e vice-versa
        lead = document.querySelector('.lead');
        if (lead) {
            if (escuro) {
                // Troca <p> por <h1>
                const newH1 = document.createElement('h1');
                newH1.className = lead.className;
                newH1.innerHTML = lead.innerHTML;
                newH1.style.fontSize = '1.5rem';
                newH1.style.textAlign = 'center';
                lead.parentNode.replaceChild(newH1, lead);
            } else {
                // Troca <h1> por <p>
                const current = document.querySelector('.lead');
                if (current && current.tagName === 'H1') {
                    const newP = document.createElement('p');
                    newP.className = current.className;
                    newP.innerHTML = current.innerHTML;
                    newP.style.fontSize = '';
                    newP.style.textAlign = '';
                    current.parentNode.replaceChild(newP, current);
                }
            }
        }
    });
});