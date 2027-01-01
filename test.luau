local nama = "Luau Shield"
local angka = { 10, 20, 30 }
local total = 0

local function tambah(a, b)
    return a + b
end

for i = 1, #angka do
    total = tambah(total, angka[i])
end

print(nama)
print("total", total)
print(string.format("rata-rata %.1f", total / #angka))

if total == 60 then
    print("test lolos")
else
    print("test gagal")
end
