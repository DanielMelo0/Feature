import React from "react";
import { FaYoutube, FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="pt-16 bg-primary">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="h2 uppercase mb-6 font-semibold">
            Inscreva-se em nossa Newsletter
          </h2>
          <p className="text-white/70">
            Seja o primeito a receber as ultimas novidades sobre promoções,
            produtos e muito mais!
          </p>
        </div>
        {/* Formulario */}
        <form
          action=""
          className="w-full max-w-3xl mx-auto flex flex-col md:flex-row gap-5 my-14"
        >
          <input
            type="text"
            placeholder="Seu endereço de email"
            className="input"
          />
          <button className="btn btn-accent min-w-[150px] ">Enviar</button>
        </form>

        {/* Links */}
        <div className="text-base text-white/60 flex gap-x-6 capitalize max-w-max mx-auto mb-9">
          <a href="#" className="hover:text-white transition-all">
            Termos de uso
          </a>
          <a href="#" className="hover:text-white transition-all">
            Acompanhar Pedido
          </a>
          n
          <a href="#" className="hover:text-white transition-all">
            Envio / Entrega
          </a>
        </div>
        {/* Socials */}
        <div className="flex gap-x-6 max-w-max mx-auto text-lg mb-16">
          <a href="#" className="hover:text-white transition-all">
            <FaYoutube />
          </a>
          <a href="#" className="hover:text-white transition-all">
            <FaInstagram />
          </a>
          <a href="#" className="hover:text-white transition-all">
            <FaTwitter />
          </a>
          <a href="#" className="hover:text-white transition-all">
            <FaFacebook />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className=" py-10 border-t border-t-white/10">
        <div className="container mx-auto">
          <div>
            Copyright &copy; Photoland 2025. Todos os Direitos Reservados.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
