import { CnpjResponseDTO } from './ong.dto';

export class CnpjMapper {
  public static cnpjToResponse(data: any): CnpjResponseDTO {
    const presidente = data.qsa?.find(
      (socio: any) => socio.qualificacao_socio === 'Presidente',
    );

    return {
      cnpj: data.cnpj,
      razaoSocial: data.razao_social,
      nomeFantasia: data.nome_fantasia,

      situacaoCadastral: data.descricao_situacao_cadastral,

      naturezaJuridica: data.natureza_juridica,

      cnaePrincipal: data.cnae_fiscal_descricao,

      cidade: data.municipio,
      uf: data.uf,

      telefone: data.ddd_telefone_1,
      email: data.email,

      dataInicioAtividade: data.data_inicio_atividade,

      presidente: presidente?.nome_socio ?? null,
    };
  }
}
