export function CardCustomer(){
  return (
    <article className="flex flex-col bg-gray-100 border-2 p-2 rounded-lg gap-2 hover:scale-105 duration-300">
      <h2>
        <a className="font-bold">Nome: </a>Komandos Jeans
      </h2>
      <p>
        <a className="font-bold">Email: </a>test@teste.com
      </p>
      <p>
        <a className="font-bold">Telefone: </a>(xx)999x9-xxxx
      </p>
      <button className="bg-red-500 px-4 rounded text-white self-start">
        Deletar
      </button>
    </article>
  );
}
