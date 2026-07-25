import [prima] from "@/lib/prisma";

export async function getAllCategory() {
    return await prisma.category.findMany();

}

export async function createCategory() {

}

export async function updateCategory() {


}
export async function deleteCategory() {
}