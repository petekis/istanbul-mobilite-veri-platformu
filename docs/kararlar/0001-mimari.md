# 0001 Mimari: batch, streaming ve tablo formatı

Durum: Önerildi
Tarih: 23 Kasım 2026

## Bağlam

<!-- Kararı gerektiren durum: kaynaklar, tüketiciler, gecikme ihtiyaçları ve kısıtlar. -->

## Karar
Aylık dosyalar batch olarak bronze, silver ve gold katmanlarından geçer. Geçiş olayları
Kafka ve Structured Streaming ile aynı kataloğa yazılır. Tablo formatı Apache Iceberg,
katalog Apache Polaris olur.
<!-- Seçilen yol, tek cümleyle: batch ve streaming bileşenleri, tablo formatı ve katalog. -->

## Gerekçe
- Aylık rapor bir gün gecikmeyi kabul eder; batch iş günde birkaç dakika çalışır ve ucuzdur.
- Durak yoğunluğu en geç 5 dakikada güncellenmelidir; bunu yalnızca streaming karşılar.
- DuckDB ve Spark aynı Iceberg tablolarını, veriyi kopyalamadan okur ve yazar
  (bronze tablosunu DuckDB yazdı, Spark okudu).
- Iceberg snapshot'ları sayesinde hatalı bir yüklemeden sonra tablo önceki haline döner.
- Elenen seçenek: bütün verinin (aylık raporlar dahil) Kafka ve akış motoru üzerinden
  işlenmesi. Akış işi gün boyu çalışır ve maliyet üretir; aylık rapor bu hıza ihtiyaç duymaz.
<!-- Ölçülebilir ihtiyaçlar ve elenen seçenekler. -->

## Sonuçlar

<!-- Kararın getirdiği iş, maliyet ve risk. -->
