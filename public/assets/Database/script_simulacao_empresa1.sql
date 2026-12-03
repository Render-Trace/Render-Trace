USE rendertrace;

-- Simulacao da empresa 1: de 28/11/2026 a 04/12/2026.
-- Estado final: 04/12/2026 as 20:00.
-- Executar depois de script_tabelas.sql e da criacao das views.
-- As quatro tolvas usam distancia_maxima = 600 no cadastro original.
-- Distancias: 48 = 92% (sobrecarga), 300 = 50% (normal),
--             132 = 78% (atencao), 570 = 5% (ociosidade).
-- Substitui SOMENTE as leituras das tolvas 1 a 4 da empresa 1.
-- As views calculam os alertas; nao existe uma tabela de alertas para inserir.

START TRANSACTION;

SET @sensor1 = (SELECT id FROM sensor WHERE fk_tolva_empresa = 1 AND fk_tolva = 1);
SET @sensor2 = (SELECT id FROM sensor WHERE fk_tolva_empresa = 1 AND fk_tolva = 2);
SET @sensor3 = (SELECT id FROM sensor WHERE fk_tolva_empresa = 1 AND fk_tolva = 3);
SET @sensor4 = (SELECT id FROM sensor WHERE fk_tolva_empresa = 1 AND fk_tolva = 4);

DELETE l FROM leitura l
JOIN sensor s ON s.id = l.fk_sensor
WHERE s.fk_tolva_empresa = 1 AND s.fk_tolva IN (1, 2, 3, 4);

-- Cada episodio tem duas leituras em alerta e uma normal para encerra-lo.
-- A duracao na vw_alertas e a diferenca entre a primeira e a ultima
-- leitura EM ALERTA, nao o horario da leitura normal seguinte.
-- Os episodios atuais das tolvas 1 e 4 ficam sem leitura normal no final.
-- Resumo esperado (periodo inteiro):
-- Tolva 1: 17 sobrecargas + 7 ociosidades = 24 alertas; 737 min acumulados.
-- Tolva 2:  5 sobrecargas + 5 ociosidades = 10 alertas; 119 min acumulados.
-- Tolva 3:  8 sobrecargas + 7 ociosidades = 15 alertas; 344 min acumulados.
-- Tolva 4:  7 sobrecargas + 14 ociosidades = 21 alertas; 645 min acumulados.

-- TOLVA 1: 24 alertas, predominancia de sobrecarga.
INSERT INTO leitura (distancia, dt_leitura, fk_sensor) VALUES
(300, '2026-11-28 00:00:00', @sensor1),
-- 28/11: sobrecarga 25 min, ociosidade 8 min, sobrecarga 40 e 12 min.
(48,  '2026-11-28 06:10:00', @sensor1),
(60,  '2026-11-28 06:35:00', @sensor1),
(300, '2026-11-28 06:36:00', @sensor1),
(570, '2026-11-28 10:20:00', @sensor1),
(580, '2026-11-28 10:28:00', @sensor1),
(300, '2026-11-28 10:29:00', @sensor1),
(48,  '2026-11-28 14:00:00', @sensor1),
(36,  '2026-11-28 14:40:00', @sensor1),
(300, '2026-11-28 14:41:00', @sensor1),
(60,  '2026-11-28 20:00:00', @sensor1),
(48,  '2026-11-28 20:12:00', @sensor1),
(300, '2026-11-28 20:13:00', @sensor1),
-- 29/11: sobrecarga 65 min, ociosidade 18 min, sobrecarga 30 min.
(48,  '2026-11-29 07:00:00', @sensor1),
(24,  '2026-11-29 08:05:00', @sensor1),
(300, '2026-11-29 08:06:00', @sensor1),
(570, '2026-11-29 13:10:00', @sensor1),
(560, '2026-11-29 13:28:00', @sensor1),
(300, '2026-11-29 13:29:00', @sensor1),
(60,  '2026-11-29 19:00:00', @sensor1),
(48,  '2026-11-29 19:30:00', @sensor1),
(300, '2026-11-29 19:31:00', @sensor1),
-- 30/11: sobrecarga 5 e 45 min, ociosidade 15 min, sobrecarga 90 min.
(48,  '2026-11-30 05:00:00', @sensor1),
(60,  '2026-11-30 05:05:00', @sensor1),
(300, '2026-11-30 05:06:00', @sensor1),
(60,  '2026-11-30 09:00:00', @sensor1),
(36,  '2026-11-30 09:45:00', @sensor1),
(300, '2026-11-30 09:46:00', @sensor1),
(570, '2026-11-30 15:00:00', @sensor1),
(585, '2026-11-30 15:15:00', @sensor1),
(300, '2026-11-30 15:16:00', @sensor1),
(48,  '2026-11-30 20:00:00', @sensor1),
(30,  '2026-11-30 21:30:00', @sensor1),
(300, '2026-11-30 21:31:00', @sensor1),
-- 01/12: ociosidade 12 min, sobrecarga 35 e 20 min.
(570, '2026-12-01 08:00:00', @sensor1),
(560, '2026-12-01 08:12:00', @sensor1),
(300, '2026-12-01 08:13:00', @sensor1),
(48,  '2026-12-01 14:00:00', @sensor1),
(60,  '2026-12-01 14:35:00', @sensor1),
(300, '2026-12-01 14:36:00', @sensor1),
(60,  '2026-12-01 19:10:00', @sensor1),
(48,  '2026-12-01 19:30:00', @sensor1),
(300, '2026-12-01 19:31:00', @sensor1),
-- 02/12: sobrecarga 18 min, ociosidade 25 min, sobrecarga 55 e 8 min.
(48,  '2026-12-02 06:00:00', @sensor1),
(60,  '2026-12-02 06:18:00', @sensor1),
(300, '2026-12-02 06:19:00', @sensor1),
(570, '2026-12-02 11:00:00', @sensor1),
(580, '2026-12-02 11:25:00', @sensor1),
(300, '2026-12-02 11:26:00', @sensor1),
(60,  '2026-12-02 15:00:00', @sensor1),
(36,  '2026-12-02 15:55:00', @sensor1),
(300, '2026-12-02 15:56:00', @sensor1),
(48,  '2026-12-02 21:00:00', @sensor1),
(60,  '2026-12-02 21:08:00', @sensor1),
(300, '2026-12-02 21:09:00', @sensor1),
-- 03/12: sobrecarga 70 min, ociosidade 10 min, sobrecarga 28 min.
(48,  '2026-12-03 07:00:00', @sensor1),
(30,  '2026-12-03 08:10:00', @sensor1),
(300, '2026-12-03 08:11:00', @sensor1),
(570, '2026-12-03 13:00:00', @sensor1),
(560, '2026-12-03 13:10:00', @sensor1),
(300, '2026-12-03 13:11:00', @sensor1),
(60,  '2026-12-03 18:30:00', @sensor1),
(48,  '2026-12-03 18:58:00', @sensor1),
(300, '2026-12-03 18:59:00', @sensor1),
-- 04/12: ociosidade 18 min, sobrecarga 50 min e alerta atual de 35 min.
(570, '2026-12-04 06:30:00', @sensor1),
(580, '2026-12-04 06:48:00', @sensor1),
(300, '2026-12-04 06:49:00', @sensor1),
(48,  '2026-12-04 13:00:00', @sensor1),
(30,  '2026-12-04 13:50:00', @sensor1),
(300, '2026-12-04 13:51:00', @sensor1),
(300, '2026-12-04 19:24:00', @sensor1),
(60,  '2026-12-04 19:25:00', @sensor1),
(48,  '2026-12-04 19:45:00', @sensor1);

-- TOLVA 2: 10 alertas, menos ocorrencias e duracoes menores.
INSERT INTO leitura (distancia, dt_leitura, fk_sensor) VALUES
(300, '2026-11-28 00:00:00', @sensor2),
-- 28/11: ociosidade 5 min.
(570, '2026-11-28 08:00:00', @sensor2),
(560, '2026-11-28 08:05:00', @sensor2),
(300, '2026-11-28 08:06:00', @sensor2),
-- 29/11: sobrecarga 12 min e ociosidade 8 min.
(48,  '2026-11-29 13:00:00', @sensor2),
(60,  '2026-11-29 13:12:00', @sensor2),
(300, '2026-11-29 13:13:00', @sensor2),
(570, '2026-11-29 20:00:00', @sensor2),
(580, '2026-11-29 20:08:00', @sensor2),
(300, '2026-11-29 20:09:00', @sensor2),
-- 30/11: sobrecarga 18 min.
(60,  '2026-11-30 06:00:00', @sensor2),
(48,  '2026-11-30 06:18:00', @sensor2),
(300, '2026-11-30 06:19:00', @sensor2),
-- 01/12: ociosidade 10 min e sobrecarga 25 min.
(570, '2026-12-01 09:00:00', @sensor2),
(560, '2026-12-01 09:10:00', @sensor2),
(300, '2026-12-01 09:11:00', @sensor2),
(48,  '2026-12-01 15:00:00', @sensor2),
(60,  '2026-12-01 15:25:00', @sensor2),
(300, '2026-12-01 15:26:00', @sensor2),
-- 02/12: ociosidade 6 min.
(570, '2026-12-02 19:00:00', @sensor2),
(580, '2026-12-02 19:06:00', @sensor2),
(300, '2026-12-02 19:07:00', @sensor2),
-- 03/12: sobrecarga 15 min.
(60,  '2026-12-03 14:00:00', @sensor2),
(48,  '2026-12-03 14:15:00', @sensor2),
(300, '2026-12-03 14:16:00', @sensor2),
-- 04/12: ociosidade 8 min e sobrecarga 12 min; termina normal.
(570, '2026-12-04 07:00:00', @sensor2),
(560, '2026-12-04 07:08:00', @sensor2),
(300, '2026-12-04 07:09:00', @sensor2),
(48,  '2026-12-04 18:00:00', @sensor2),
(60,  '2026-12-04 18:12:00', @sensor2),
(300, '2026-12-04 18:13:00', @sensor2);

-- TOLVA 3: 15 alertas; termina em atencao, sem alerta ativo.
INSERT INTO leitura (distancia, dt_leitura, fk_sensor) VALUES
(300, '2026-11-28 00:00:00', @sensor3),
-- 28/11: sobrecarga 18 min e ociosidade 12 min.
(48,  '2026-11-28 09:00:00', @sensor3),
(60,  '2026-11-28 09:18:00', @sensor3),
(300, '2026-11-28 09:19:00', @sensor3),
(570, '2026-11-28 19:00:00', @sensor3),
(580, '2026-11-28 19:12:00', @sensor3),
(300, '2026-11-28 19:13:00', @sensor3),
-- 29/11: ociosidade 35 min e sobrecarga 8 min.
(570, '2026-11-29 07:00:00', @sensor3),
(560, '2026-11-29 07:35:00', @sensor3),
(300, '2026-11-29 07:36:00', @sensor3),
(60,  '2026-11-29 14:00:00', @sensor3),
(48,  '2026-11-29 14:08:00', @sensor3),
(300, '2026-11-29 14:09:00', @sensor3),
-- 30/11: sobrecarga 25 min, ociosidade 40 min e sobrecarga 12 min.
(48,  '2026-11-30 06:00:00', @sensor3),
(36,  '2026-11-30 06:25:00', @sensor3),
(300, '2026-11-30 06:26:00', @sensor3),
(570, '2026-11-30 13:00:00', @sensor3),
(585, '2026-11-30 13:40:00', @sensor3),
(300, '2026-11-30 13:41:00', @sensor3),
(60,  '2026-11-30 20:00:00', @sensor3),
(48,  '2026-11-30 20:12:00', @sensor3),
(300, '2026-11-30 20:13:00', @sensor3),
-- 01/12: ociosidade 18 min e sobrecarga 30 min.
(570, '2026-12-01 10:00:00', @sensor3),
(560, '2026-12-01 10:18:00', @sensor3),
(300, '2026-12-01 10:19:00', @sensor3),
(48,  '2026-12-01 16:00:00', @sensor3),
(60,  '2026-12-01 16:30:00', @sensor3),
(300, '2026-12-01 16:31:00', @sensor3),
-- 02/12: sobrecarga 5 min e ociosidade 55 min.
(60,  '2026-12-02 08:00:00', @sensor3),
(48,  '2026-12-02 08:05:00', @sensor3),
(300, '2026-12-02 08:06:00', @sensor3),
(570, '2026-12-02 19:00:00', @sensor3),
(580, '2026-12-02 19:55:00', @sensor3),
(300, '2026-12-02 19:56:00', @sensor3),
-- 03/12: ociosidade 22 min e sobrecarga 16 min.
(570, '2026-12-03 07:00:00', @sensor3),
(560, '2026-12-03 07:22:00', @sensor3),
(300, '2026-12-03 07:23:00', @sensor3),
(48,  '2026-12-03 15:00:00', @sensor3),
(60,  '2026-12-03 15:16:00', @sensor3),
(300, '2026-12-03 15:17:00', @sensor3),
-- 04/12: sobrecarga 28 min e ociosidade 20 min; depois entra em atencao.
(48,  '2026-12-04 09:00:00', @sensor3),
(36,  '2026-12-04 09:28:00', @sensor3),
(300, '2026-12-04 09:29:00', @sensor3),
(570, '2026-12-04 18:00:00', @sensor3),
(580, '2026-12-04 18:20:00', @sensor3),
(300, '2026-12-04 18:21:00', @sensor3),
(168, '2026-12-04 19:30:00', @sensor3),
(150, '2026-12-04 19:45:00', @sensor3);

-- TOLVA 4: 21 alertas, predominancia de ociosidade.
INSERT INTO leitura (distancia, dt_leitura, fk_sensor) VALUES
(300, '2026-11-28 00:00:00', @sensor4),
-- 28/11: ociosidade 40 e 25 min, sobrecarga 12 min.
(570, '2026-11-28 06:00:00', @sensor4),
(580, '2026-11-28 06:40:00', @sensor4),
(300, '2026-11-28 06:41:00', @sensor4),
(570, '2026-11-28 14:00:00', @sensor4),
(560, '2026-11-28 14:25:00', @sensor4),
(300, '2026-11-28 14:26:00', @sensor4),
(48,  '2026-11-28 20:00:00', @sensor4),
(60,  '2026-11-28 20:12:00', @sensor4),
(300, '2026-11-28 20:13:00', @sensor4),
-- 29/11: ociosidade 65 min, sobrecarga 18 min e ociosidade 30 min.
(570, '2026-11-29 08:00:00', @sensor4),
(585, '2026-11-29 09:05:00', @sensor4),
(300, '2026-11-29 09:06:00', @sensor4),
(60,  '2026-11-29 15:00:00', @sensor4),
(48,  '2026-11-29 15:18:00', @sensor4),
(300, '2026-11-29 15:19:00', @sensor4),
(570, '2026-11-29 21:00:00', @sensor4),
(580, '2026-11-29 21:30:00', @sensor4),
(300, '2026-11-29 21:31:00', @sensor4),
-- 30/11: sobrecarga 8 min, ociosidade 90 e 15 min.
(48,  '2026-11-30 07:00:00', @sensor4),
(60,  '2026-11-30 07:08:00', @sensor4),
(300, '2026-11-30 07:09:00', @sensor4),
(570, '2026-11-30 12:00:00', @sensor4),
(590, '2026-11-30 13:30:00', @sensor4),
(300, '2026-11-30 13:31:00', @sensor4),
(570, '2026-11-30 19:00:00', @sensor4),
(560, '2026-11-30 19:15:00', @sensor4),
(300, '2026-11-30 19:16:00', @sensor4),
-- 01/12: ociosidade 35 min, sobrecarga 25 min e ociosidade 50 min.
(570, '2026-12-01 05:00:00', @sensor4),
(580, '2026-12-01 05:35:00', @sensor4),
(300, '2026-12-01 05:36:00', @sensor4),
(48,  '2026-12-01 13:00:00', @sensor4),
(36,  '2026-12-01 13:25:00', @sensor4),
(300, '2026-12-01 13:26:00', @sensor4),
(570, '2026-12-01 20:00:00', @sensor4),
(585, '2026-12-01 20:50:00', @sensor4),
(300, '2026-12-01 20:51:00', @sensor4),
-- 02/12: ociosidade 12 e 45 min, sobrecarga 5 min.
(570, '2026-12-02 09:00:00', @sensor4),
(560, '2026-12-02 09:12:00', @sensor4),
(300, '2026-12-02 09:13:00', @sensor4),
(570, '2026-12-02 16:00:00', @sensor4),
(580, '2026-12-02 16:45:00', @sensor4),
(300, '2026-12-02 16:46:00', @sensor4),
(60,  '2026-12-02 22:00:00', @sensor4),
(48,  '2026-12-02 22:05:00', @sensor4),
(300, '2026-12-02 22:06:00', @sensor4),
-- 03/12: ociosidade 70 min, sobrecarga 10 min e ociosidade 28 min.
(570, '2026-12-03 06:00:00', @sensor4),
(590, '2026-12-03 07:10:00', @sensor4),
(300, '2026-12-03 07:11:00', @sensor4),
(48,  '2026-12-03 14:00:00', @sensor4),
(60,  '2026-12-03 14:10:00', @sensor4),
(300, '2026-12-03 14:11:00', @sensor4),
(570, '2026-12-03 19:00:00', @sensor4),
(580, '2026-12-03 19:28:00', @sensor4),
(300, '2026-12-03 19:29:00', @sensor4),
-- 04/12: ociosidade 32 min, sobrecarga 18 min e alerta atual de 12 min.
(570, '2026-12-04 08:00:00', @sensor4),
(585, '2026-12-04 08:32:00', @sensor4),
(300, '2026-12-04 08:33:00', @sensor4),
(48,  '2026-12-04 15:00:00', @sensor4),
(60,  '2026-12-04 15:18:00', @sensor4),
(300, '2026-12-04 15:19:00', @sensor4),
(300, '2026-12-04 19:47:00', @sensor4),
(550, '2026-12-04 19:48:00', @sensor4);

-- Leituras finais com variacao de ocupacao, sem abrir novos episodios.
-- Inseridas por ultimo porque vw_infos_tolvas_individuais usa MAX(id).
INSERT INTO leitura (distancia, dt_leitura, fk_sensor) VALUES
(78,  '2026-12-04 19:51:00', @sensor1),
(72,  '2026-12-04 19:52:00', @sensor1),
(60,  '2026-12-04 19:53:00', @sensor1),
(54,  '2026-12-04 19:54:00', @sensor1),
(48,  '2026-12-04 19:55:00', @sensor1),
(42,  '2026-12-04 19:56:00', @sensor1),
(36,  '2026-12-04 19:57:00', @sensor1),
(54,  '2026-12-04 19:58:00', @sensor1),
(60,  '2026-12-04 19:59:00', @sensor1),
(48,  '2026-12-04 20:00:00', @sensor1),
(330, '2026-12-04 19:51:00', @sensor2),
(318, '2026-12-04 19:52:00', @sensor2),
(306, '2026-12-04 19:53:00', @sensor2),
(294, '2026-12-04 19:54:00', @sensor2),
(282, '2026-12-04 19:55:00', @sensor2),
(270, '2026-12-04 19:56:00', @sensor2),
(288, '2026-12-04 19:57:00', @sensor2),
(312, '2026-12-04 19:58:00', @sensor2),
(306, '2026-12-04 19:59:00', @sensor2),
(300, '2026-12-04 20:00:00', @sensor2),
(174, '2026-12-04 19:51:00', @sensor3),
(168, '2026-12-04 19:52:00', @sensor3),
(156, '2026-12-04 19:53:00', @sensor3),
(150, '2026-12-04 19:54:00', @sensor3),
(144, '2026-12-04 19:55:00', @sensor3),
(132, '2026-12-04 19:56:00', @sensor3),
(126, '2026-12-04 19:57:00', @sensor3),
(120, '2026-12-04 19:58:00', @sensor3),
(138, '2026-12-04 19:59:00', @sensor3),
(132, '2026-12-04 20:00:00', @sensor3),
(550, '2026-12-04 19:51:00', @sensor4),
(555, '2026-12-04 19:52:00', @sensor4),
(560, '2026-12-04 19:53:00', @sensor4),
(570, '2026-12-04 19:54:00', @sensor4),
(580, '2026-12-04 19:55:00', @sensor4),
(585, '2026-12-04 19:56:00', @sensor4),
(575, '2026-12-04 19:57:00', @sensor4),
(560, '2026-12-04 19:58:00', @sensor4),
(565, '2026-12-04 19:59:00', @sensor4),
(570, '2026-12-04 20:00:00', @sensor4);

COMMIT;

-- CONFERENCIA: estados finais (92%, 50%, 78%, 5%).
SELECT id_tolva, perc_cheia, ultima_leitura
FROM vw_infos_tolvas_individuais
WHERE fk_empresa = 1
ORDER BY id_tolva;

-- CONFERENCIA: quantidades e tempos acumulados no periodo inteiro.
-- Esperado: tolva 1 = 24 alertas; 2 = 10; 3 = 15; 4 = 21.
SELECT id_tolva, COUNT(*) AS alertas_total,
    SUM(CASE WHEN tipo_alerta = 'Sobrecarga' THEN 1 ELSE 0 END) AS sobrecargas,
    SUM(CASE WHEN tipo_alerta = 'Ociosidade' THEN 1 ELSE 0 END) AS ociosidades,
    SUM(duracao_minutos) AS tempo_acumulado_min
FROM vw_alertas
WHERE id_empresa = 1
AND inicio_alerta >= '2026-11-28 00:00:00'
AND inicio_alerta < '2026-12-05 00:00:00'
GROUP BY id_tolva
ORDER BY id_tolva;

-- CONFERENCIA: ultimo episodio de cada tolva.
-- Tolvas 1 e 4: ativos, 35 e 12 min. Tolvas 2 e 3: ja encerrados.
SELECT id_tolva, tipo_alerta, inicio_alerta, fim_alerta, duracao_minutos
FROM vw_alertas a
WHERE id_empresa = 1
AND inicio_alerta = (
    SELECT MAX(inicio_alerta) FROM vw_alertas ultimo
    WHERE ultimo.id_empresa = a.id_empresa AND ultimo.id_tolva = a.id_tolva
)
ORDER BY id_tolva;

-- CONFERENCIA: graficos e tabela semanal, sem depender de CURDATE().
SELECT * FROM vw_grafico_tolva
WHERE fk_empresa = 1 AND dt BETWEEN '2026-11-28' AND '2026-12-04'
ORDER BY fk_tolva, dt;

SELECT * FROM vw_tabela_tolva
WHERE fk_empresa = 1 AND dt BETWEEN '2026-11-28' AND '2026-12-04'
ORDER BY fk_tolva, dt;

-- Historico equivalente as ultimas 24h da simulacao em 04/12 as 20h.
-- Os indicadores da aplicacao continuam usando NOW() do banco.
SELECT id_tolva, tipo_alerta, inicio_alerta, fim_alerta, duracao_minutos
FROM vw_alertas
WHERE id_empresa = 1
AND inicio_alerta >= '2026-12-03 20:00:00'
AND inicio_alerta <= '2026-12-04 20:00:00'
ORDER BY id_tolva, inicio_alerta;
